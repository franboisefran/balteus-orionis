<?php

declare(strict_types=1);

use App\Enums\PublicationStatus;
use App\Http\Controllers\AtlasController;
use App\Http\Controllers\ExpeditionController;
use App\Http\Controllers\GenesisController;
use App\Http\Controllers\LearnController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\Studio\AuthController;
use App\Http\Controllers\Studio\CelestialObjectController;
use App\Http\Controllers\Studio\SimbadLookupController;
use App\Http\Controllers\Studio\StudioController;
use App\Models\CelestialObject;
use App\Models\Expedition;
use App\Models\SpectralLayer;
use App\Models\StellarModel;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

Route::get('/', function (): Response {
    $featuredSlugs = [
        'm42-orion-nebula',
        'saturn',
        'ngc-2024-flame-nebula',
        'centaurus-a',
    ];

    $featured = CelestialObject::query()
        ->where('status', PublicationStatus::Published)
        ->whereNotNull('hero_image_path')
        ->whereIn('slug', $featuredSlugs)
        ->get(['id', 'slug', 'catalog_id', 'name', 'object_type', 'distance_label', 'hero_image_path'])
        ->sortBy(fn (CelestialObject $item) => array_search($item->slug, $featuredSlugs, true))
        ->values();

    return Inertia::render('Home', [
        'stats' => [
            'objects' => CelestialObject::query()->where('status', PublicationStatus::Published)->count(),
            'layers' => SpectralLayer::query()->count(),
            'stellar_models' => StellarModel::query()->where('status', PublicationStatus::Published)->count(),
            'expeditions' => Expedition::query()->where('status', PublicationStatus::Published)->count(),
        ],
        'featured' => $featured,
    ]);
})->name('home');

Route::get('/about', fn (): Response => Inertia::render('About'))->name('about');
Route::get('/search', SearchController::class)->name('search');
Route::get('/tonight', [AtlasController::class, 'tonight'])->name('tonight');
Route::get('/compare', [AtlasController::class, 'compare'])->name('compare');
Route::get('/light-time', [AtlasController::class, 'lightTime'])->name('light-time');
Route::get('/lightbox', [AtlasController::class, 'lightbox'])->name('lightbox');
Route::get('/notebook', [AtlasController::class, 'notebook'])->name('notebook');
Route::get('/sky-map', [AtlasController::class, 'skyMap'])->name('sky-map');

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

        Route::get('/simbad/lookup', SimbadLookupController::class)
            ->name('simbad.lookup');

        Route::get('/objects/create', [CelestialObjectController::class, 'create'])
            ->name('objects.create');
        Route::post('/objects', [CelestialObjectController::class, 'store'])
            ->name('objects.store');
        Route::get('/objects/{celestialObject}/edit', [CelestialObjectController::class, 'edit'])
            ->name('objects.edit');
        Route::put('/objects/{celestialObject}', [CelestialObjectController::class, 'update'])
            ->name('objects.update');
        Route::delete('/objects/{celestialObject}', [CelestialObjectController::class, 'destroy'])
            ->name('objects.destroy');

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

Route::prefix('learn')->name('learn.')->group(function (): void {
    Route::get('/bodies', [LearnController::class, 'bodies'])->name('bodies');
    Route::get('/spectrum', [LearnController::class, 'spectrum'])->name('spectrum');
    Route::get('/sources', [LearnController::class, 'sources'])->name('sources');
    Route::get('/gallery', [LearnController::class, 'gallery'])->name('gallery');
    Route::get('/gallery/search', [LearnController::class, 'searchGallery'])->name('gallery.search');
    Route::get('/glossary', [LearnController::class, 'glossary'])->name('glossary');
});
