<?php

declare(strict_types=1);

namespace App\Http\Controllers\Studio;

use App\Http\Controllers\Controller;
use App\Services\SimbadLookupService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use RuntimeException;

class SimbadLookupController extends Controller
{
    public function __invoke(Request $request, SimbadLookupService $simbad): JsonResponse
    {
        $validated = $request->validate([
            'q' => ['required', 'string', 'min:1', 'max:120'],
        ]);

        try {
            $result = $simbad->lookup($validated['q']);
        } catch (RuntimeException $e) {
            report($e);

            return response()->json([
                'message' => 'Falha ao consultar o serviço SIMBAD no momento',
            ], 502);
        }

        if ($result === null) {
            return response()->json([
                'message' => 'Nenhum objeto encontrado no SIMBAD para esse identificador',
            ], 404);
        }

        return response()->json($result);
    }
}
