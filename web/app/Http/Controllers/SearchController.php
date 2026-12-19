<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use App\Models\Expedition;
use App\Models\StellarModel;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $rawQuery = trim((string) $request->query('q', ''));

        if (mb_strlen($rawQuery) < 2) {
            return response()->json([
                'objects' => [],
                'models' => [],
                'expeditions' => [],
            ]);
        }

        $like = '%'.str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $rawQuery).'%';

        $objects = CelestialObject::query()
            ->where('status', PublicationStatus::Published)
            ->where(function ($query) use ($like): void {
                $query
                    ->where('catalog_id', 'ILIKE', $like)
                    ->orWhere('slug', 'ILIKE', $like)
                    ->orWhere('constellation', 'ILIKE', $like)
                    ->orWhereRaw("name->>'pt' ILIKE ?", [$like])
                    ->orWhereRaw("name->>'en' ILIKE ?", [$like]);
            })
            ->orderBy('catalog_id')
            ->limit(6)
            ->get([
                'id',
                'slug',
                'catalog_id',
                'name',
                'object_type',
                'constellation',
                'distance_label',
            ]);

        $models = StellarModel::query()
            ->where('status', PublicationStatus::Published)
            ->where(function ($query) use ($like): void {
                $query
                    ->where('slug', 'ILIKE', $like)
                    ->orWhereRaw("name->>'pt' ILIKE ?", [$like])
                    ->orWhereRaw("name->>'en' ILIKE ?", [$like])
                    ->orWhereRaw("summary->>'pt' ILIKE ?", [$like])
                    ->orWhereRaw("summary->>'en' ILIKE ?", [$like]);
            })
            ->orderBy('initial_mass_solar')
            ->limit(5)
            ->get([
                'id',
                'slug',
                'name',
                'initial_mass_solar',
                'final_remnant',
            ]);

        $expeditions = Expedition::query()
            ->where('status', PublicationStatus::Published)
            ->where(function ($query) use ($like): void {
                $query
                    ->where('slug', 'ILIKE', $like)
                    ->orWhereRaw("title->>'pt' ILIKE ?", [$like])
                    ->orWhereRaw("title->>'en' ILIKE ?", [$like])
                    ->orWhereRaw("tagline->>'pt' ILIKE ?", [$like])
                    ->orWhereRaw("tagline->>'en' ILIKE ?", [$like]);
            })
            ->orderBy('sort_order')
            ->limit(5)
            ->get([
                'id',
                'slug',
                'title',
                'category',
                'estimated_minutes',
            ]);

        return response()->json([
            'objects' => $objects,
            'models' => $models,
            'expeditions' => $expeditions,
        ]);
    }
}
