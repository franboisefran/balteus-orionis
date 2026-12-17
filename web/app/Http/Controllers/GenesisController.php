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
            ->with(['evolutionStages', 'referenceObject:id,slug,name,catalog_id'])
            ->orderBy('initial_mass_solar')
            ->get();

        return Inertia::render('Genesis/Index', [
            'models' => $models,
        ]);
    }

    public function show(StellarModel $stellarModel): Response
    {
        abort_unless($stellarModel->status === PublicationStatus::Published, 404);

        $stellarModel->load(['evolutionStages', 'referenceObject:id,slug,name,catalog_id']);

        return Inertia::render('Genesis/Show', [
            'model' => $stellarModel,
        ]);
    }
}
