<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Enums\PublicationStatus;
use App\Models\StellarModel;
use Inertia\Inertia;
use Inertia\Response;

class GenesisController extends Controller
{
    public function index(): Response
    {
        $models = StellarModel::query()
            ->published()
            ->with(['evolutionStages', 'referenceObject:id,slug,name,catalog_id,hero_image_path'])
            ->orderBy('initial_mass_solar')
            ->get();

        return Inertia::render('Genesis/Index', [
            'models' => $models,
        ]);
    }

    public function show(StellarModel $stellarModel): Response
    {
        abort_unless($stellarModel->status === PublicationStatus::Published, 404);

        $stellarModel->load(['evolutionStages', 'referenceObject.spectralLayers']);

        $comparisonModels = StellarModel::query()
            ->published()
            ->whereKeyNot($stellarModel->id)
            ->with('evolutionStages')
            ->orderBy('initial_mass_solar')
            ->get();

        return Inertia::render('Genesis/Show', [
            'model' => $stellarModel,
            'comparisonModels' => $comparisonModels,
        ]);
    }
}
