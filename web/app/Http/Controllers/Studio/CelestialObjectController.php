<?php

declare(strict_types=1);

namespace App\Http\Controllers\Studio;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Http\Controllers\Controller;
use App\Models\CelestialObject;
use App\Models\SpectralLayer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CelestialObjectController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Studio/Objects/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validateObject($request, isCreate: true);

        $object = CelestialObject::query()->create(
            $this->buildAttributes($validated),
        );

        return redirect()
            ->route('studio.objects.edit', $object)
            ->with('success', 'Objeto criado! Rode o comando do astro-pipeline abaixo para gerar as camadas espectrais');
    }

    public function edit(CelestialObject $celestialObject): Response
    {
        $celestialObject->load([
            'spectralLayers',
            'pipelineRuns' => fn ($query) => $query->latest('id')->limit(10),
        ]);

        return Inertia::render('Studio/Objects/Edit', [
            'object' => $celestialObject,
        ]);
    }

    public function update(Request $request, CelestialObject $celestialObject): RedirectResponse
    {
        $validated = $this->validateObject($request, isCreate: false);

        $celestialObject->update(
            $this->buildAttributes($validated, $celestialObject),
        );

        return back()->with('success', 'Objeto atualizado com sucesso!');
    }

    public function destroy(CelestialObject $celestialObject): RedirectResponse
    {
        $name = (string) ($celestialObject->name['pt'] ?? $celestialObject->slug);

        $celestialObject->delete();

        return redirect()
            ->route('studio.index')
            ->with('success', "Objeto {$name} removido do catálogo!");
    }

    public function setDefaultLayer(
        CelestialObject $celestialObject,
        SpectralLayer $spectralLayer,
    ): RedirectResponse {
        abort_unless($spectralLayer->celestial_object_id === $celestialObject->id, 404);

        DB::transaction(function () use ($celestialObject, $spectralLayer): void {
            $celestialObject->spectralLayers()->update(['is_default' => false]);
            $spectralLayer->update(['is_default' => true]);
            $celestialObject->update(['hero_image_path' => $spectralLayer->image_path]);
        });

        return back()->with('success', "Camada {$spectralLayer->mission} definida como padrão e capa do Atlas");
    }

    public function updateLayer(
        Request $request,
        CelestialObject $celestialObject,
        SpectralLayer $spectralLayer,
    ): RedirectResponse {
        abort_unless($spectralLayer->celestial_object_id === $celestialObject->id, 404);

        $validated = $request->validate([
            'title.pt' => ['required', 'string', 'max:160'],
            'title.en' => ['required', 'string', 'max:160'],
            'description.pt' => ['nullable', 'string'],
            'description.en' => ['nullable', 'string'],
            'wavelength_label' => ['nullable', 'string', 'max:80'],
            'credit' => ['nullable', 'string', 'max:255'],
        ]);

        $descPt = trim((string) ($validated['description']['pt'] ?? ''));
        $descEn = trim((string) ($validated['description']['en'] ?? ''));

        $wavelengthLabel = trim((string) ($validated['wavelength_label'] ?? ''));
        $credit = trim((string) ($validated['credit'] ?? ''));

        $spectralLayer->update([
            'title' => [
                'pt' => trim($validated['title']['pt']),
                'en' => trim($validated['title']['en']),
            ],
            'description' => ($descPt !== '' || $descEn !== '')
                ? ['pt' => $descPt, 'en' => $descEn]
                : null,
            'wavelength_label' => $wavelengthLabel !== '' ? $wavelengthLabel : null,
            'credit' => $credit !== '' ? $credit : null,
        ]);

        return back()->with('success', "Camada {$spectralLayer->mission} atualizada!");
    }

    /** @return array<string, mixed> */
    private function validateObject(Request $request, bool $isCreate): array
    {
        $rules = [
            'catalog_id' => ['required', 'string', 'max:80'],
            'object_type' => ['required', Rule::enum(CelestialObjectType::class)],
            'name.pt' => ['required', 'string', 'max:160'],
            'name.en' => ['required', 'string', 'max:160'],
            'tagline.pt' => ['nullable', 'string', 'max:320'],
            'tagline.en' => ['nullable', 'string', 'max:320'],
            'distance_ly' => ['nullable', 'numeric', 'min:0'],
            'distance_label.pt' => ['nullable', 'string', 'max:120'],
            'distance_label.en' => ['nullable', 'string', 'max:120'],
            'constellation' => ['nullable', 'string', 'max:80'],
            'spectral_class' => ['nullable', 'string', 'max:60'],
            'apparent_magnitude' => ['nullable', 'numeric'],
            'ra_deg' => ['nullable', 'numeric', 'between:0,360'],
            'dec_deg' => ['nullable', 'numeric', 'between:-90,90'],
            'status' => ['required', Rule::enum(PublicationStatus::class)],
            'is_featured' => ['required', 'boolean'],
            'layers_content.intro.pt' => ['nullable', 'string'],
            'layers_content.intro.en' => ['nullable', 'string'],
            'layers_content.conceptual.pt' => ['nullable', 'string'],
            'layers_content.conceptual.en' => ['nullable', 'string'],
            'layers_content.technical.pt' => ['nullable', 'string'],
            'layers_content.technical.en' => ['nullable', 'string'],
        ];

        if ($isCreate) {
            $rules['slug'] = [
                'required',
                'string',
                'max:120',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                Rule::unique('celestial_objects', 'slug'),
            ];
        }

        return $request->validate($rules);
    }

    /**
     * @param  array<string, mixed>  $validated
     * @return array<string, mixed>
     */
    private function buildAttributes(array $validated, ?CelestialObject $existing = null): array
    {
        $layersContent = [];
        foreach (['intro', 'conceptual', 'technical'] as $depth) {
            $pt = trim((string) ($validated['layers_content'][$depth]['pt'] ?? ''));
            $en = trim((string) ($validated['layers_content'][$depth]['en'] ?? ''));

            if ($pt !== '' || $en !== '') {
                $layersContent[$depth] = ['pt' => $pt, 'en' => $en];
            }
        }

        $taglinePt = trim((string) ($validated['tagline']['pt'] ?? ''));
        $taglineEn = trim((string) ($validated['tagline']['en'] ?? ''));

        $distancePt = trim((string) ($validated['distance_label']['pt'] ?? ''));
        $distanceEn = trim((string) ($validated['distance_label']['en'] ?? ''));

        $nextStatus = PublicationStatus::from((string) $validated['status']);

        $attributes = [
            'catalog_id' => trim((string) $validated['catalog_id']),
            'object_type' => CelestialObjectType::from((string) $validated['object_type']),
            'name' => [
                'pt' => trim((string) $validated['name']['pt']),
                'en' => trim((string) $validated['name']['en']),
            ],
            'tagline' => ($taglinePt !== '' || $taglineEn !== '')
                ? ['pt' => $taglinePt, 'en' => $taglineEn]
                : null,
            'distance_ly' => $validated['distance_ly'] ?? null,
            'distance_label' => ($distancePt !== '' || $distanceEn !== '')
                ? ['pt' => $distancePt, 'en' => $distanceEn]
                : null,
            'constellation' => isset($validated['constellation']) && trim((string) $validated['constellation']) !== ''
                ? trim((string) $validated['constellation'])
                : null,
            'spectral_class' => isset($validated['spectral_class']) && trim((string) $validated['spectral_class']) !== ''
                ? trim((string) $validated['spectral_class'])
                : null,
            'apparent_magnitude' => $validated['apparent_magnitude'] ?? null,
            'ra_deg' => $validated['ra_deg'] ?? null,
            'dec_deg' => $validated['dec_deg'] ?? null,
            'status' => $nextStatus,
            'is_featured' => (bool) $validated['is_featured'],
            'published_at' => $nextStatus === PublicationStatus::Published
                ? ($existing?->published_at ?? now())
                : $existing?->published_at,
            'layers_content' => $layersContent !== [] ? $layersContent : null,
        ];

        if ($existing === null && isset($validated['slug'])) {
            $attributes['slug'] = trim((string) $validated['slug']);
        }

        return $attributes;
    }
}
