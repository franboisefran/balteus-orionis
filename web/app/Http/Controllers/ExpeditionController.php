<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Enums\PublicationStatus;
use App\Models\Expedition;
use Inertia\Inertia;
use Inertia\Response;

class ExpeditionController extends Controller
{
    public function index(): Response
    {
        $expeditions = Expedition::query()
            ->published()
            ->withCount('waypoints')
            ->with('targetObject:id,slug,name,catalog_id,hero_image_path')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return Inertia::render('Expeditions/Index', [
            'expeditions' => $expeditions,
        ]);
    }

    public function show(Expedition $expedition): Response
    {
        abort_unless($expedition->status === PublicationStatus::Published, 404);

        $expedition->load(['waypoints', 'targetObject.spectralLayers']);

        return Inertia::render('Expeditions/Show', [
            'expedition' => $expedition,
        ]);
    }
}
