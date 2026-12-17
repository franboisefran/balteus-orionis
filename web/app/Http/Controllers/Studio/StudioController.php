<?php

declare(strict_types=1);

namespace App\Http\Controllers\Studio;

use App\Enums\PipelineRunStatus;
use App\Enums\PublicationStatus;
use App\Http\Controllers\Controller;
use App\Models\CelestialObject;
use App\Models\Expedition;
use App\Models\PipelineRun;
use App\Models\SpectralLayer;
use App\Models\StellarModel;
use Inertia\Inertia;
use Inertia\Response;

class StudioController extends Controller
{
    public function index(): Response
    {
        $objects = CelestialObject::query()
            ->withCount(['spectralLayers', 'pipelineRuns'])
            ->orderByDesc('is_featured')
            ->orderBy('id')
            ->get();

        $runs = PipelineRun::query()
            ->with('celestialObject:id,slug,name,catalog_id')
            ->latest('id')
            ->limit(25)
            ->get();

        $stats = [
            'objects_total' => $objects->count(),
            'objects_published' => $objects->where('status', PublicationStatus::Published)->count(),
            'objects_draft' => $objects->where('status', PublicationStatus::Draft)->count(),
            'spectral_layers' => SpectralLayer::query()->count(),
            'pipeline_completed' => PipelineRun::query()->where('status', PipelineRunStatus::Completed)->count(),
            'pipeline_failed' => PipelineRun::query()->where('status', PipelineRunStatus::Failed)->count(),
            'stellar_models' => StellarModel::query()->count(),
            'expeditions' => Expedition::query()->count(),
        ];

        return Inertia::render('Studio/Index', [
            'stats' => $stats,
            'objects' => $objects,
            'runs' => $runs,
        ]);
    }
}
