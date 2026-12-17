<?php

declare(strict_types=1);

use App\Http\Controllers\AtlasController;
use App\Http\Controllers\ExpeditionController;
use App\Http\Controllers\GenesisController;
use App\Http\Controllers\Studio\AuthController;
use App\Http\Controllers\Studio\CelestialObjectController;
use App\Http\Controllers\Studio\StudioController;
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

Route::prefix('studio')->name('studio.')->group(function (): void {
    Route::middleware('guest')->group(function (): void {
        Route::get('/login', [AuthController::class, 'create'])->name('login');
        Route::post('/login', [AuthController::class, 'store'])->name('login.store');
    });

    Route::middleware('auth')->group(function (): void {
        Route::get('/', [StudioController::class, 'index'])->name('index');
        Route::post('/logout', [AuthController::class, 'destroy'])->name('logout');

        Route::get('/objects/{celestialObject}/edit', [CelestialObjectController::class, 'edit'])
            ->name('objects.edit');
        Route::put('/objects/{celestialObject}', [CelestialObjectController::class, 'update'])
            ->name('objects.update');

        Route::patch('/objects/{celestialObject}/layers/{spectralLayer}/default', [CelestialObjectController::class, 'setDefaultLayer'])
            ->name('layers.default');
        Route::put('/objects/{celestialObject}/layers/{spectralLayer}', [CelestialObjectController::class, 'updateLayer'])
            ->name('layers.update');
    });
});

Route::post('/locale', function (Request $request): RedirectResponse {
    $validated = $request->validate([
        'locale' => ['required', 'string', 'in:pt,en'],
    ]);

    $request->session()->put('locale', $validated['locale']);

    return back();
})->name('locale.update');
