<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Inertia\Response;

class LearnController extends Controller
{
    public function bodies(): Response
    {
        $objects = CelestialObject::query()
            ->where('status', PublicationStatus::Published)
            ->orderByDesc('is_featured')
            ->orderBy('id')
            ->get([
                'id',
                'slug',
                'catalog_id',
                'name',
                'object_type',
                'distance_label',
                'hero_image_path',
            ]);

        $grouped = [];
        foreach (CelestialObjectType::cases() as $type) {
            $matching = $objects->filter(
                static fn (CelestialObject $item): bool => $item->object_type === $type,
            );

            $grouped[$type->value] = [
                'count' => $matching->count(),
                'samples' => $matching->take(4)->values()->all(),
            ];
        }

        return Inertia::render('Learn/Bodies', [
            'catalogByType' => $grouped,
            'totalPublished' => $objects->count(),
        ]);
    }

    public function spectrum(): Response
    {
        return Inertia::render('Learn/Spectrum');
    }

    public function sources(): Response
    {
        return Inertia::render('Learn/Sources');
    }

    public function gallery(): Response
    {
        return Inertia::render('Learn/Gallery');
    }

    public function searchNasaGallery(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'q' => ['required', 'string', 'min:2', 'max:100'],
            'page' => ['nullable', 'integer', 'min:1', 'max:20'],
            'year_start' => ['nullable', 'integer', 'min:1920', 'max:2030'],
            'year_end' => ['nullable', 'integer', 'min:1920', 'max:2030'],
        ]);

        $query = trim($validated['q']);
        $page = (int) ($validated['page'] ?? 1);
        $pageSize = 12;

        $params = [
            'q' => $query,
            'media_type' => 'image',
            'page' => $page,
            'page_size' => $pageSize,
        ];

        if (isset($validated['year_start'])) {
            $params['year_start'] = (int) $validated['year_start'];
        }
        if (isset($validated['year_end'])) {
            $params['year_end'] = (int) $validated['year_end'];
        }

        try {
            $response = Http::timeout(12)
                ->withHeaders(['User-Agent' => 'BalteusOrionis/1.0'])
                ->get('https://images-api.nasa.gov/search', $params);
        } catch (\Throwable) {
            return response()->json([
                'message' => 'Não foi possível conectar à NASA Image Library agora.',
            ], 502);
        }

        if (! $response->successful()) {
            return response()->json([
                'message' => "A NASA Image Library retornou HTTP {$response->status()}.",
            ], 502);
        }

        $collection = $response->json('collection');
        $rawItems = is_array($collection['items'] ?? null) ? $collection['items'] : [];
        $totalHits = (int) ($collection['metadata']['total_hits'] ?? 0);

        $items = [];
        foreach ($rawItems as $entry) {
            $data = $entry['data'][0] ?? null;
            $links = $entry['links'] ?? [];

            if (! is_array($data) || ! is_array($links)) {
                continue;
            }

            $thumb = null;
            foreach ($links as $link) {
                if (($link['render'] ?? null) === 'image' && is_string($link['href'] ?? null)) {
                    $thumb = $link['href'];
                    break;
                }
            }

            if ($thumb === null) {
                continue;
            }

            $nasaId = (string) ($data['nasa_id'] ?? '');
            $description = trim(strip_tags((string) ($data['description'] ?? '')));

            $items[] = [
                'nasa_id' => $nasaId,
                'title' => (string) ($data['title'] ?? $nasaId),
                'description' => mb_strlen($description) > 220
                    ? mb_substr($description, 0, 217).'...'
                    : $description,
                'center' => is_string($data['center'] ?? null) ? $data['center'] : 'NASA',
                'date_created' => is_string($data['date_created'] ?? null)
                    ? substr($data['date_created'], 0, 10)
                    : null,
                'thumb_url' => $thumb,
                'details_url' => $nasaId !== ''
                    ? 'https://images.nasa.gov/details/'.rawurlencode($nasaId)
                    : 'https://images.nasa.gov',
            ];
        }

        return response()->json([
            'query' => $query,
            'page' => $page,
            'total_hits' => $totalHits,
            'has_more' => ($page * $pageSize) < $totalHits && $page < 20,
            'items' => $items,
        ]);
    }

    public function glossary(): Response
    {
        return Inertia::render('Learn/Glossary');
    }
}
