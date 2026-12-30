<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Enums\PipelineRunStatus;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use App\Models\Expedition;
use App\Models\PipelineRun;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AtlasController extends Controller
{
    public function index(): Response
    {
        $objects = CelestialObject::query()
            ->published()
            ->with('spectralLayers:id,celestial_object_id,band,mission,image_path,is_default,sort_order')
            ->withCount('spectralLayers')
            ->orderByDesc('is_featured')
            ->orderBy('id')
            ->get();

        return Inertia::render('Atlas/Index', [
            'objects' => $objects,
        ]);
    }

    public function tonight(): Response
    {
        $objects = CelestialObject::query()
            ->published()
            ->with('spectralLayers:id,celestial_object_id,band,mission,image_path,is_default,sort_order')
            ->orderByDesc('is_featured')
            ->orderBy('id')
            ->get();

        return Inertia::render('Tonight', [
            'objects' => $objects,
        ]);
    }

    public function compare(Request $request): Response
    {
        $objects = CelestialObject::query()
            ->published()
            ->with('spectralLayers:id,celestial_object_id,band,mission,image_path,is_default,sort_order')
            ->orderBy('id')
            ->get();

        return Inertia::render('Compare', [
            'objects' => $objects,
            'initialA' => $request->string('a')->toString() ?: null,
            'initialB' => $request->string('b')->toString() ?: null,
        ]);
    }

    public function lightTime(Request $request): Response
    {
        $objects = CelestialObject::query()
            ->published()
            ->whereNotNull('distance_ly')
            ->with('spectralLayers:id,celestial_object_id,band,mission,image_path,is_default,sort_order')
            ->orderBy('distance_ly')
            ->get();

        return Inertia::render('LightTime', [
            'objects' => $objects,
            'initialTarget' => $request->string('target')->toString() ?: null,
        ]);
    }

    public function lightbox(Request $request): Response
    {
        $objects = CelestialObject::query()
            ->published()
            ->has('spectralLayers', '>=', 2)
            ->with([
                'spectralLayers' => fn ($query) => $query
                    ->orderBy('sort_order')
                    ->orderBy('id'),
            ])
            ->orderByDesc('is_featured')
            ->orderBy('id')
            ->get();

        return Inertia::render('Lightbox', [
            'objects' => $objects,
            'initialTarget' => $request->string('target')->toString() ?: null,
        ]);
    }

    public function notebook(): Response
    {
        $objects = CelestialObject::query()
            ->published()
            ->with('spectralLayers:id,celestial_object_id,band,mission,image_path,is_default,sort_order')
            ->orderByDesc('is_featured')
            ->orderBy('id')
            ->get();

        $expeditions = Expedition::query()
            ->orderBy('id')
            ->get();

        return Inertia::render('Notebook', [
            'objects' => $objects,
            'expeditions' => $expeditions,
        ]);
    }

    public function skyMap(Request $request): Response
    {
        $objects = CelestialObject::query()
            ->published()
            ->whereNotNull('ra_deg')
            ->whereNotNull('dec_deg')
            ->with('spectralLayers:id,celestial_object_id,band,mission,image_path,is_default,sort_order')
            ->orderByDesc('is_featured')
            ->orderBy('id')
            ->get();

        return Inertia::render('SkyMap', [
            'objects' => $objects,
            'initialTarget' => $request->string('target')->toString() ?: null,
        ]);
    }

    public function show(CelestialObject $celestialObject): Response
    {
        abort_unless($celestialObject->status === PublicationStatus::Published, 404);

        $celestialObject->load('spectralLayers');

        $latestRun = PipelineRun::query()
            ->where('celestial_object_id', $celestialObject->id)
            ->where('status', PipelineRunStatus::Completed)
            ->latest('finished_at')
            ->first();

        $telemetry = null;

        if ($latestRun && is_array($latestRun->output_manifest)) {
            $manifest = $latestRun->output_manifest;
            $layersMeta = [];

            foreach (($manifest['layers'] ?? []) as $layer) {
                if (! is_array($layer) || empty($layer['image_path'])) {
                    continue;
                }

                $layersMeta[(string) $layer['image_path']] = [
                    'key' => $layer['key'] ?? null,
                    'fits_source_url' => $layer['fits_source_url'] ?? null,
                    'fits_stats' => is_array($layer['fits_stats'] ?? null) ? $layer['fits_stats'] : null,
                ];
            }

            $telemetry = [
                'pipeline_name' => (string) ($manifest['pipeline_name'] ?? $latestRun->pipeline_name),
                'fov_deg' => isset($manifest['fov_deg']) ? (float) $manifest['fov_deg'] : null,
                'finished_at' => $latestRun->finished_at?->toIso8601String(),
                'layers' => $layersMeta,
            ];
        }

        return Inertia::render('Atlas/Show', [
            'object' => $celestialObject,
            'telemetry' => $telemetry,
        ]);
    }

    public function orbits(Request $request): Response
    {
        $allowedPresets = [
            'three-black-holes',
            'figure-eight',
            'sgr-a-slingshot',
            'circumbinary',
        ];

        $requested = $request->string('preset')->toString();
        $initialPreset = in_array($requested, $allowedPresets, true) ? $requested : null;

        $relatedObjects = CelestialObject::query()
            ->published()
            ->whereIn('object_type', ['black_hole', 'quasar'])
            ->orderByDesc('is_featured')
            ->orderBy('id')
            ->limit(4)
            ->get(['id', 'slug', 'catalog_id', 'name', 'object_type', 'distance_label', 'hero_image_path']);

        return Inertia::render('Orbits', [
            'initialPreset' => $initialPreset,
            'relatedObjects' => $relatedObjects,
        ]);
    }
}
