<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use App\Models\CelestialObject;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class LearnController extends Controller
{
    private const USER_AGENT = 'BalteusOrionis/1.0 (https://github.com/franboisefran/balteus-orionis; astronomy-educational-observatory)';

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

    public function searchGallery(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'q' => ['required', 'string', 'min:2', 'max:100'],
            'source' => ['nullable', 'string', Rule::in(['nasa', 'eso', 'esa', 'asia', 'south'])],
            'page' => ['nullable', 'integer', 'min:1', 'max:20'],
            'year_start' => ['nullable', 'integer', 'min:1920', 'max:2030'],
            'year_end' => ['nullable', 'integer', 'min:1920', 'max:2030'],
        ]);

        $query = trim($validated['q']);
        $source = (string) ($validated['source'] ?? 'nasa');
        $page = (int) ($validated['page'] ?? 1);
        $yearStart = isset($validated['year_start']) ? (int) $validated['year_start'] : null;
        $yearEnd = isset($validated['year_end']) ? (int) $validated['year_end'] : null;

        $cacheKey = 'balteus:gallery:v3:'.md5((string) json_encode([
            $source,
            mb_strtolower($query),
            $page,
            $yearStart,
            $yearEnd,
        ]));

        $cached = Cache::get($cacheKey);
        if (is_array($cached)) {
            return response()->json($cached);
        }

        $response = $source === 'nasa'
            ? $this->queryNasaArchive($query, $page, $yearStart, $yearEnd)
            : $this->queryWikimediaArchive($source, $query, $page);

        if ($response->getStatusCode() === 200) {
            $data = $response->getData(true);
            if (is_array($data) && count($data['items'] ?? []) > 0) {
                Cache::put($cacheKey, $data, now()->addMinutes(30));
            }
        }

        return $response;
    }

    public function glossary(): Response
    {
        return Inertia::render('Learn/Glossary');
    }

    private function queryNasaArchive(
        string $query,
        int $page,
        ?int $yearStart,
        ?int $yearEnd,
    ): JsonResponse {
        $pageSize = 12;

        $params = [
            'q' => $query,
            'media_type' => 'image',
            'page' => $page,
            'page_size' => $pageSize,
        ];

        if ($yearStart !== null) {
            $params['year_start'] = $yearStart;
        }
        if ($yearEnd !== null) {
            $params['year_end'] = $yearEnd;
        }

        try {
            $response = Http::timeout(12)
                ->withHeaders(['User-Agent' => self::USER_AGENT])
                ->get('https://images-api.nasa.gov/search', $params);
        } catch (\Throwable) {
            return response()->json([
                'message' => 'Não foi possível conectar à NASA Image Library agora',
            ], 502);
        }

        if (! $response->successful()) {
            return response()->json([
                'message' => "A NASA Image Library retornou HTTP {$response->status()}",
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
            $description = $this->cleanExcerpt((string) ($data['description'] ?? ''));
            $center = is_string($data['center'] ?? null) && $data['center'] !== ''
                ? "NASA · {$data['center']}"
                : 'NASA';

            $items[] = [
                'id' => 'nasa-'.$nasaId,
                'title' => (string) ($data['title'] ?? $nasaId),
                'description' => $description,
                'source_label' => $center,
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
            'source' => 'nasa',
            'query' => $query,
            'page' => $page,
            'total_hits' => $totalHits,
            'has_more' => ($page * $pageSize) < $totalHits && $page < 20,
            'items' => $items,
        ]);
    }

    private function queryWikimediaArchive(string $source, string $query, int $page): JsonResponse
    {
        $pageSize = 12;
        $offset = ($page - 1) * $pageSize;
        $lowerQuery = mb_strtolower($query);

        if ($source === 'eso') {
            $prefix = str_contains($lowerQuery, 'eso') ? '' : 'ESO ';
            $searchExpr = "{$prefix}{$query} filetype:bitmap";
        } elseif ($source === 'esa') {
            $prefix = str_contains($lowerQuery, 'esa') ? '' : 'ESA ';
            $searchExpr = "{$prefix}{$query} filetype:bitmap";
        } elseif ($source === 'asia') {
            $hasAsiaKeyword = (bool) preg_match(
                '/\b(subaru|naoj|jaxa|akari|xrism|hinode|isro|aditya|astrosat|fast|naoc|cnsa|lamost|tianyan|hayabusa|kaguya)\b/i',
                $query,
            );
            $prefix = $hasAsiaKeyword ? '' : 'Subaru ';
            $searchExpr = "{$prefix}{$query} filetype:bitmap";
        } else {
            $hasSouthKeyword = (bool) preg_match(
                '/\b(meerkat|sarao|salt|ska|skao|askap|csiro|parkes|atca|mwa|lna|pico dos dias|soar|inpe|bingo|observatorio|observatory|telescope|telescopio|southern african)\b/i',
                $query,
            );
            $suffix = $hasSouthKeyword ? '' : ' observatory';
            $searchExpr = "{$query}{$suffix} filetype:bitmap";
        }

        $fallbackSourceLabel = match ($source) {
            'eso' => 'ESO · Chile / Europa',
            'esa' => 'ESA · Europa',
            'asia' => 'Ásia · Japão · Índia · China',
            default => 'Sul Global · ZA · AU · BR',
        };

        $searchPayload = null;
        for ($attempt = 1; $attempt <= 2; $attempt++) {
            try {
                $searchResponse = Http::timeout(12)
                    ->withHeaders(['User-Agent' => self::USER_AGENT])
                    ->get('https://commons.wikimedia.org/w/api.php', [
                        'action' => 'query',
                        'format' => 'json',
                        'list' => 'search',
                        'srnamespace' => 6,
                        'srsearch' => $searchExpr,
                        'srlimit' => $pageSize,
                        'sroffset' => $offset,
                        'srinfo' => 'totalhits',
                        'srprop' => '',
                    ]);
            } catch (\Throwable) {
                if ($attempt === 2) {
                    return response()->json([
                        'message' => 'Não foi possível conectar ao acervo aberto internacional agora',
                    ], 502);
                }
                usleep(500_000);

                continue;
            }

            if (! $searchResponse->successful()) {
                return response()->json([
                    'message' => "O acervo internacional retornou HTTP {$searchResponse->status()}",
                ], 502);
            }

            $searchPayload = $searchResponse->json();
            $errorCode = is_array($searchPayload) ? ($searchPayload['error']['code'] ?? null) : null;

            if ($errorCode === 'cirrussearch-too-busy-error' && $attempt === 1) {
                usleep(500_000);

                continue;
            }

            if (is_array($searchPayload) && isset($searchPayload['error'])) {
                return response()->json([
                    'message' => 'O buscador do Wikimedia Commons está temporariamente sobrecarregado. Tente novamente em alguns segundos',
                ], 503);
            }

            break;
        }

        $searchEntries = is_array($searchPayload['query']['search'] ?? null)
            ? $searchPayload['query']['search']
            : [];
        $totalHits = isset($searchPayload['query']['searchinfo']['totalhits'])
            ? (int) $searchPayload['query']['searchinfo']['totalhits']
            : null;
        $hasMore = isset($searchPayload['continue']['sroffset']) && $page < 20;

        $pageIds = array_values(array_filter(
            array_map(
                static fn (mixed $row): ?int => is_array($row) && isset($row['pageid']) ? (int) $row['pageid'] : null,
                $searchEntries,
            ),
            static fn (?int $id): bool => $id !== null && $id > 0,
        ));

        if ($pageIds === []) {
            return response()->json([
                'source' => $source,
                'query' => $query,
                'page' => $page,
                'total_hits' => $totalHits ?? 0,
                'has_more' => false,
                'items' => [],
            ]);
        }

        try {
            $infoResponse = Http::timeout(12)
                ->withHeaders(['User-Agent' => self::USER_AGENT])
                ->get('https://commons.wikimedia.org/w/api.php', [
                    'action' => 'query',
                    'format' => 'json',
                    'pageids' => implode('|', $pageIds),
                    'prop' => 'imageinfo',
                    'iiprop' => 'url|extmetadata|timestamp',
                    'iiurlwidth' => 500,
                ]);
        } catch (\Throwable) {
            return response()->json([
                'message' => 'Não foi possível carregar as miniaturas do acervo internacional agora',
            ], 502);
        }

        if (! $infoResponse->successful()) {
            return response()->json([
                'message' => "O acervo internacional retornou HTTP {$infoResponse->status()}",
            ], 502);
        }

        $pagesById = is_array($infoResponse->json('query.pages'))
            ? $infoResponse->json('query.pages')
            : [];

        $items = [];
        foreach ($pageIds as $pageId) {
            $entry = $pagesById[(string) $pageId] ?? null;
            if (! is_array($entry)) {
                continue;
            }

            $info = $entry['imageinfo'][0] ?? null;
            if (! is_array($info)) {
                continue;
            }

            $thumb = is_string($info['thumburl'] ?? null)
                ? $info['thumburl']
                : (is_string($info['url'] ?? null) ? $info['url'] : null);

            if ($thumb === null) {
                continue;
            }

            $meta = is_array($info['extmetadata'] ?? null) ? $info['extmetadata'] : [];
            $objectName = $this->cleanText((string) ($meta['ObjectName']['value'] ?? ''));
            $rawTitle = (string) ($entry['title'] ?? '');
            $cleanFileTitle = preg_replace('/^File:/i', '', $rawTitle) ?? $rawTitle;
            $cleanFileTitle = preg_replace('/\.[a-zA-Z0-9]{2,5}$/', '', $cleanFileTitle) ?? $cleanFileTitle;
            $cleanFileTitle = str_replace('_', ' ', trim($cleanFileTitle));

            $title = ($objectName !== '' && mb_strlen($objectName) <= 120)
                ? $objectName
                : $cleanFileTitle;

            $description = $this->cleanExcerpt((string) ($meta['ImageDescription']['value'] ?? ''));
            $artist = $this->cleanText((string) ($meta['Artist']['value'] ?? ''));
            $credit = $this->cleanText((string) ($meta['Credit']['value'] ?? ''));

            $sourceLabel = $fallbackSourceLabel;
            if ($artist !== '' && mb_strlen($artist) <= 46) {
                $sourceLabel = $artist;
            } elseif ($credit !== '' && mb_strlen($credit) <= 46) {
                $sourceLabel = $credit;
            }

            $rawDate = (string) ($meta['DateTimeOriginal']['value'] ?? ($info['timestamp'] ?? ''));
            $dateCreated = preg_match('/(\d{4}-\d{2}-\d{2})/', $rawDate, $matches) === 1
                ? $matches[1]
                : (preg_match('/(\d{4})/', $rawDate, $yearMatch) === 1 ? $yearMatch[1] : null);

            $items[] = [
                'id' => 'wm-'.$pageId,
                'title' => $title !== '' ? $title : 'Observatory image',
                'description' => $description,
                'source_label' => $sourceLabel,
                'date_created' => $dateCreated,
                'thumb_url' => $thumb,
                'details_url' => is_string($info['descriptionurl'] ?? null)
                    ? $info['descriptionurl']
                    : 'https://commons.wikimedia.org',
            ];
        }

        return response()->json([
            'source' => $source,
            'query' => $query,
            'page' => $page,
            'total_hits' => $totalHits,
            'has_more' => $hasMore,
            'items' => $items,
        ]);
    }

    private function cleanText(string $value): string
    {
        $decoded = html_entity_decode(strip_tags($value), ENT_QUOTES | ENT_HTML5, 'UTF-8');

        return trim((string) preg_replace('/\s+/', ' ', $decoded));
    }

    private function cleanExcerpt(string $value): string
    {
        $clean = $this->cleanText($value);

        return mb_strlen($clean) > 220
            ? mb_substr($clean, 0, 217).'...'
            : $clean;
    }
}
