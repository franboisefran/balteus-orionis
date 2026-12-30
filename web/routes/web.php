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

/* Public Observatory & Utilities */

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

Route::get('/search', SearchController::class)
    ->middleware('throttle:public-search')
    ->name('search');

Route::post('/locale', function (Request $request): RedirectResponse {
    $validated = $request->validate([
        'locale' => ['required', 'string', 'in:pt,en'],
    ]);

    $request->session()->put('locale', $validated['locale']);

    return back();
})->middleware('throttle:locale-switch')->name('locale.update');

/* Interactive Instruments */

Route::controller(AtlasController::class)->group(function (): void {
    Route::get('/tonight', 'tonight')->name('tonight');
    Route::get('/sky-map', 'skyMap')->name('sky-map');
    Route::get('/lightbox', 'lightbox')->name('lightbox');
    Route::get('/compare', 'compare')->name('compare');
    Route::get('/light-time', 'lightTime')->name('light-time');
    Route::get('/notebook', 'notebook')->name('notebook');
});

Route::controller(AtlasController::class)->group(function (): void {
    Route::get('/tonight', 'tonight')->name('tonight');
    Route::get('/sky-map', 'skyMap')->name('sky-map');
    Route::get('/lightbox', 'lightbox')->name('lightbox');
    Route::get('/compare', 'compare')->name('compare');
    Route::get('/light-time', 'lightTime')->name('light-time');
    Route::get('/notebook', 'notebook')->name('notebook');
    Route::get('/orbits', 'orbits')->name('orbits');
});

/* Collections (Atlas, Genesis & Expeditions) */

Route::prefix('atlas')->name('atlas.')->controller(AtlasController::class)->group(function (): void {
    Route::get('/', 'index')->name('index');
    Route::get('/{celestialObject}', 'show')->name('show');
});

Route::prefix('genesis')->name('genesis.')->controller(GenesisController::class)->group(function (): void {
    Route::get('/', 'index')->name('index');
    Route::get('/{stellarModel}', 'show')->name('show');
});

Route::prefix('expeditions')->name('expeditions.')->controller(ExpeditionController::class)->group(function (): void {
    Route::get('/', 'index')->name('index');
    Route::get('/{expedition}', 'show')->name('show');
});

/* Learn */

Route::prefix('learn')->name('learn.')->controller(LearnController::class)->group(function (): void {
    Route::get('/bodies', 'bodies')->name('bodies');
    Route::get('/spectrum', 'spectrum')->name('spectrum');
    Route::get('/sources', 'sources')->name('sources');
    Route::get('/gallery', 'gallery')->name('gallery');
    Route::get('/gallery/search', 'searchGallery')
        ->middleware('throttle:public-search')
        ->name('gallery.search');
    Route::get('/glossary', 'glossary')->name('glossary');
});

/* Curatorial Studio */

Route::prefix('studio')->name('studio.')->group(function (): void {
    Route::middleware('guest')->controller(AuthController::class)->group(function (): void {
        Route::get('/login', 'create')->name('login');
        Route::post('/login', 'store')
            ->middleware('throttle:studio-login')
            ->name('login.store');
    });

    Route::middleware('auth')->group(function (): void {
        Route::get('/', [StudioController::class, 'index'])->name('index');
        Route::post('/logout', [AuthController::class, 'destroy'])->name('logout');

        Route::get('/simbad/lookup', SimbadLookupController::class)
            ->middleware('throttle:studio-simbad')
            ->name('simbad.lookup');

        Route::prefix('objects')->controller(CelestialObjectController::class)->group(function (): void {
            Route::get('/create', 'create')->name('objects.create');
            Route::post('/', 'store')->name('objects.store');
            Route::get('/{celestialObject}/edit', 'edit')->name('objects.edit');
            Route::put('/{celestialObject}', 'update')->name('objects.update');
            Route::delete('/{celestialObject}', 'destroy')->name('objects.destroy');

            Route::patch('/{celestialObject}/layers/{spectralLayer}/default', 'setDefaultLayer')
                ->name('layers.default');
            Route::put('/{celestialObject}/layers/{spectralLayer}', 'updateLayer')
                ->name('layers.update');
        });
    });
});
