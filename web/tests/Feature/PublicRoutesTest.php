<?php

declare(strict_types=1);

use App\Enums\BrandAccent;
use App\Enums\CelestialObjectType;
use App\Enums\ExpeditionCategory;
use App\Enums\PublicationStatus;
use App\Enums\StellarRemnant;
use App\Models\CelestialObject;
use App\Models\Expedition;
use App\Models\StellarModel;
use Inertia\Testing\AssertableInertia as Assert;

it('renders all primary public pages successfully', function (string $uri, string $component): void {
    $this->get($uri)
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component($component));
})->with([
    'home' => ['/', 'Home'],
    'about' => ['/about', 'About'],
    'atlas index' => ['/atlas', 'Atlas/Index'],
    'genesis index' => ['/genesis', 'Genesis/Index'],
    'expeditions index' => ['/expeditions', 'Expeditions/Index'],
    'tonight' => ['/tonight', 'Tonight'],
    'sky map' => ['/sky-map', 'SkyMap'],
    'compare' => ['/compare', 'Compare'],
    'light time' => ['/light-time', 'LightTime'],
    'lightbox' => ['/lightbox', 'Lightbox'],
    'notebook' => ['/notebook', 'Notebook'],
    'learn bodies' => ['/learn/bodies', 'Learn/Bodies'],
    'learn spectrum' => ['/learn/spectrum', 'Learn/Spectrum'],
    'learn sources' => ['/learn/sources', 'Learn/Sources'],
    'learn gallery' => ['/learn/gallery', 'Learn/Gallery'],
    'learn glossary' => ['/learn/glossary', 'Learn/Glossary'],
]);

it('renders detail pages for published celestial objects, stellar models, and expeditions', function (): void {
    $object = CelestialObject::query()->create([
        'slug' => 'test-europa',
        'catalog_id' => 'SOL-V-II',
        'object_type' => CelestialObjectType::SolarBody,
        'name' => ['pt' => 'Europa', 'en' => 'Europa'],
        'tagline' => ['pt' => 'Lua oceânica', 'en' => 'Ocean moon'],
        'distance_ly' => 0.0000665,
        'physical_metrics' => ['diameter_km' => 3122],
        'layers_content' => ['intro' => ['pt' => 'Intro', 'en' => 'Intro']],
        'status' => PublicationStatus::Published,
        'published_at' => now(),
    ]);

    $model = StellarModel::query()->create([
        'slug' => 'test-solar-1m',
        'name' => ['pt' => 'Estrela solar', 'en' => 'Solar star'],
        'summary' => ['pt' => 'Resumo', 'en' => 'Summary'],
        'reference_object_id' => $object->id,
        'initial_mass_solar' => 1.0,
        'metallicity_z' => 0.014,
        'lifespan_myr' => 10000.0,
        'final_remnant' => StellarRemnant::WhiteDwarf,
        'is_preset' => true,
        'status' => PublicationStatus::Published,
        'published_at' => now(),
    ]);

    $expedition = Expedition::query()->create([
        'slug' => 'test-ocean-hunt',
        'title' => ['pt' => 'Caça aos oceanos', 'en' => 'Ocean hunt'],
        'tagline' => ['pt' => 'Subsuperfície', 'en' => 'Subsurface'],
        'category' => ExpeditionCategory::PlanetaryWorlds,
        'accent' => BrandAccent::Emerald,
        'target_object_id' => $object->id,
        'estimated_minutes' => 5,
        'sort_order' => 1,
        'status' => PublicationStatus::Published,
        'published_at' => now(),
    ]);

    $this->get(route('atlas.show', $object))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Atlas/Show')
            ->where('object.slug', 'test-europa'),
        );

    $this->get(route('genesis.show', $model))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('Genesis/Show'));

    $this->get(route('expeditions.show', $expedition))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('Expeditions/Show'));

    $this->get('/atlas/non-existent-object')->assertNotFound();
});

it('switches and validates the session locale', function (): void {
    $this->post(route('locale.update'), ['locale' => 'en'])
        ->assertRedirect()
        ->assertSessionHas('locale', 'en');

    $this->post(route('locale.update'), ['locale' => 'fr'])
        ->assertSessionHasErrors('locale');
});
