<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Enums\PipelineRunStatus;
use App\Enums\SpectralBand;
use App\Models\CelestialObject;
use App\Models\PipelineRun;
use App\Models\SpectralLayer;
use Carbon\CarbonImmutable;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

class ImportPipelineManifest extends Command
{
    protected $signature = 'balteus:import-pipeline
        {slug? : Slug do objeto celeste (omite para importar todos os manifestos encontrados)}';

    protected $description = 'Importa manifestos e camadas espectrais gerados pelo astro-pipeline';

    public function handle(): int
    {
        $slug = $this->argument('slug');

        $manifestPaths = is_string($slug)
            ? [public_path("media/atlas/{$slug}/manifest.json")]
            : File::glob(public_path('media/atlas/*/manifest.json'));

        if ($manifestPaths === []) {
            $this->warn('Nenhum manifest.json encontrado em public/atlas/.');

            return self::FAILURE;
        }

        foreach ($manifestPaths as $path) {
            if (! File::exists($path)) {
                $this->error("Manifesto não encontrado: {$path}");

                continue;
            }

            $manifest = json_decode(File::get($path), true, 512, JSON_THROW_ON_ERROR);
            $object = CelestialObject::query()->where('slug', $manifest['slug'] ?? '')->first();

            if (! $object) {
                $this->warn("Objeto não encontrado no banco para slug: {$manifest['slug']}");

                continue;
            }

            /** @var list<array<string, mixed>> $layers */
            $layers = $manifest['layers'] ?? [];

            if ($layers !== []) {
                // Remove camadas placeholder antigas agora que temos FITS processados
                $object->spectralLayers()
                    ->where('image_path', 'like', '%-placeholder.webp')
                    ->delete();
            }

            $firstImagePath = null;

            foreach ($layers as $index => $layer) {
                $band = SpectralBand::tryFrom((string) $layer['band']);
                if (! $band) {
                    continue;
                }

                $isDefault = $index === 0;
                $firstImagePath ??= (string) $layer['image_path'];

                SpectralLayer::updateOrCreate(
                    [
                        'celestial_object_id' => $object->id,
                        'band' => $band,
                        'mission' => (string) $layer['mission'],
                    ],
                    [
                        'instrument' => $layer['instrument'] ?? null,
                        'wavelength_label' => $layer['wavelength_label'] ?? null,
                        'title' => $layer['title'],
                        'description' => $layer['description'] ?? null,
                        'image_path' => (string) $layer['image_path'],
                        'fits_source_url' => $layer['fits_source_url'] ?? null,
                        'credit' => $layer['credit'] ?? null,
                        'sort_order' => (int) ($layer['sort_order'] ?? ($index + 1)),
                        'is_default' => $isDefault,
                    ],
                );
            }

            if ($firstImagePath !== null) {
                $object->update(['hero_image_path' => $firstImagePath]);
            }

            PipelineRun::create([
                'celestial_object_id' => $object->id,
                'target_query' => (string) ($manifest['target_query'] ?? $object->catalog_id),
                'pipeline_name' => (string) ($manifest['pipeline_name'] ?? 'hips_multispectral_v1'),
                'status' => PipelineRunStatus::Completed,
                'params' => ['fov_deg' => $manifest['fov_deg'] ?? null],
                'output_manifest' => $manifest,
                'started_at' => isset($manifest['started_at']) ? CarbonImmutable::parse($manifest['started_at']) : now(),
                'finished_at' => isset($manifest['finished_at']) ? CarbonImmutable::parse($manifest['finished_at']) : now(),
            ]);

            $this->info("✓ {$object->slug}: ".count($layers).' camadas importadas');
        }

        return self::SUCCESS;
    }
}
