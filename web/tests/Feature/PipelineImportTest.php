<?php

declare(strict_types=1);

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Enums\SpectralBand;
use App\Models\CelestialObject;
use App\Models\PipelineRun;
use App\Models\SpectralLayer;
use Illuminate\Support\Facades\File;

it('imports spectral layers from a pipeline manifest and removes old placeholders', function (): void {
    $slug = 'pest-import-target';
    $dir = public_path("media/atlas/{$slug}");

    $object = CelestialObject::query()->create([
        'slug' => $slug,
        'catalog_id' => 'NGC 9999',
        'object_type' => CelestialObjectType::GalaxyCluster,
        'name' => ['pt' => 'Alvo de Teste', 'en' => 'Test Target'],
        'status' => PublicationStatus::Published,
        'published_at' => now(),
    ]);

    SpectralLayer::query()->create([
        'celestial_object_id' => $object->id,
        'band' => SpectralBand::Optical,
        'mission' => 'Placeholder',
        'title' => ['pt' => 'Temporário', 'en' => 'Temporary'],
        'image_path' => "/media/atlas/{$slug}/old-placeholder.webp",
        'sort_order' => 1,
        'is_default' => true,
    ]);

    $longSourceUrl = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/'.str_repeat('a', 260).'.png';

    File::ensureDirectoryExists($dir);
    File::put("{$dir}/manifest.json", json_encode([
        'slug' => $slug,
        'target_query' => 'NGC 9999',
        'pipeline_name' => 'hips_multispectral_v1',
        'fov_deg' => 0.8,
        'layers' => [
            [
                'band' => 'optical',
                'mission' => 'DSS2',
                'instrument' => 'Color',
                'wavelength_label' => 'Óptico',
                'title' => ['pt' => 'Óptico DSS2', 'en' => 'DSS2 Optical'],
                'image_path' => "/media/atlas/{$slug}/optical.webp",
                'fits_source_url' => $longSourceUrl,
                'credit' => 'CDS',
                'sort_order' => 1,
            ],
            [
                'band' => 'infrared',
                'mission' => 'AllWISE',
                'instrument' => 'WISE',
                'wavelength_label' => 'IR médio',
                'title' => ['pt' => 'AllWISE', 'en' => 'AllWISE'],
                'image_path' => "/media/atlas/{$slug}/infrared_mid.webp",
                'credit' => 'NASA/WISE',
                'sort_order' => 2,
            ],
        ],
    ], JSON_THROW_ON_ERROR));

    try {
        $this->artisan('balteus:import-pipeline', ['slug' => $slug])
            ->assertSuccessful();

        $object->refresh();

        expect($object->hero_image_path)->toBe("/media/atlas/{$slug}/optical.webp");
        expect($object->spectralLayers()->count())->toBe(2);
        expect($object->spectralLayers()->where('mission', 'Placeholder')->exists())->toBeFalse();
        expect($object->spectralLayers()->where('mission', 'DSS2')->value('fits_source_url'))->toBe($longSourceUrl);
        expect(PipelineRun::query()->where('celestial_object_id', $object->id)->count())->toBe(1);
    } finally {
        File::deleteDirectory($dir);
    }
});
