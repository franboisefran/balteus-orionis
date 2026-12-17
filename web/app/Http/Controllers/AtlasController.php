<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use Inertia\Inertia;
use Inertia\Response;

class AtlasController extends Controller
{
    public function index(): Response
    {
        $objects = CelestialObject::query()
            ->published()
            ->withCount('spectralLayers')
            ->orderByDesc('is_featured')
            ->orderBy('id')
            ->get();

        return Inertia::render('Atlas/Index', [
            'objects' => $objects,
        ]);
    }

    public function show(CelestialObject $celestialObject): Response
    {
        abort_unless($celestialObject->status === PublicationStatus::Published, 404);

        $celestialObject->load('spectralLayers');

        return Inertia::render('Atlas/Show', [
            'object' => $celestialObject,
        ]);
    }
}
