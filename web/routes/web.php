<?php

declare(strict_types=1);

use App\Http\Controllers\AtlasController;
use App\Http\Controllers\ExpeditionController;
use App\Http\Controllers\GenesisController;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

Route::get('/', fn (): Response => Inertia::render('Home'))->name('home');

Route::prefix('atlas')->name('atlas.')->group(function (): void {
    Route::get('/', [AtlasController::class, 'index'])->name('index');
    Route::get('/{celestialObject}', [AtlasController::class, 'show'])->name('show');
});

Route::prefix('genesis')->name('genesis.')->group(function (): void {
    Route::get('/', [GenesisController::class, 'index'])->name('index');
    Route::get('/{stellarModel}', [GenesisController::class, 'show'])->name('show');
});

Route::prefix('expeditions')->name('expeditions.')->group(function (): void {
    Route::get('/', [ExpeditionController::class, 'index'])->name('index');
    Route::get('/{expedition}', [ExpeditionController::class, 'show'])->name('show');
});

Route::post('/locale', function (Request $request): RedirectResponse {
    $validated = $request->validate([
        'locale' => ['required', 'string', 'in:pt,en'],
    ]);

    $request->session()->put('locale', $validated['locale']);

    return back();
})->name('locale.update');
