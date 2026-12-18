<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class NasaGalleryController extends Controller
{
    private const API_URL = 'https://images-api.nasa.gov/search';

    public function search(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'q' => ['required', 'string', 'min:2', 'max:100'],
            'page' => ['nullable', 'integer', 'min:1', 'max:20'],
        ]);

        try {
            $response = Http::timeout(12)
                ->withHeaders(['User-Agent' => 'BalteusOrionis/1.0'])
                ->get(self::API_URL, [
                    'q' => trim($validated['q']),
                    'media_type' => 'image',
                    'page' => $validated['page'] ?? 1,
                    'page_size' => 18,
                ]);
        } catch (\Throwable) {
            return response()->json([
                'message' => 'Não foi possível conectar à NASA Image Library agora',
            ], 502);
        }

        if (! $response->successful()) {
            return response()->json([
                'message' => "NASA Image Library retornou HTTP {$response->status()}",
            ], 502);
        }

        $rawItems = $response->json('collection.items', []);
        $totalHits = (int) $response->json('collection.metadata.total_hits', 0);

        $items = [];
        foreach ($rawItems as $entry) {
            $data = $entry['data'][0] ?? null;
            if (! is_array($data)) {
                continue;
            }

            $thumb = null;
            foreach ($entry['links'] ?? [] as $link) {
                if (($link['rel'] ?? null) === 'preview' && ! empty($link['href'])) {
                    $thumb = (string) $link['href'];
                    break;
                }
            }

            if ($thumb === null) {
                continue;
            }

            $nasaId = (string) ($data['nasa_id'] ?? '');
            $items[] = [
                'nasa_id' => $nasaId,
                'title' => (string) ($data['title'] ?? 'Untitled'),
                'description' => (string) ($data['description'] ?? ''),
                'center' => (string) ($data['center'] ?? 'NASA'),
                'date_created' => isset($data['date_created']) ? substr((string) $data['date_created'], 0, 10) : null,
                'thumb_url' => $thumb,
                'source_url' => $nasaId !== '' ? "https://images.nasa.gov/details/{$nasaId}" : 'https://images.nasa.gov',
            ];
        }

        return response()->json([
            'total_hits' => $totalHits,
            'items' => $items,
        ]);
    }
}
