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

it('returns empty results for queries shorter than two characters', function (): void {
    $this->getJson('/search?q=a')
        ->assertOk()
        ->assertExactJson([
            'objects' => [],
            'models' => [],
            'expeditions' => [],
        ]);
});

it('searches published objects, stellar models, and expeditions in PT and EN while hiding drafts', function (): void {
    CelestialObject::query()->create([
        'slug' => 'vela-pulsar',
        'catalog_id' => 'PSR B0833-45',
        'object_type' => CelestialObjectType::Pulsar,
        'name' => ['pt' => 'Pulsar de Vela', 'en' => 'Vela Pulsar'],
        'constellation' => 'Vela',
        'status' => PublicationStatus::Published,
        'published_at' => now(),
    ]);

    CelestialObject::query()->create([
        'slug' => 'draft-pulsar',
        'catalog_id' => 'PSR DRAFT',
        'object_type' => CelestialObjectType::Pulsar,
        'name' => ['pt' => 'Pulsar Secreto', 'en' => 'Secret Pulsar'],
        'status' => PublicationStatus::Draft,
    ]);

    StellarModel::query()->create([
        'slug' => 'pulsar-progenitor',
        'name' => ['pt' => 'Progenitora de Pulsar', 'en' => 'Pulsar Progenitor'],
        'summary' => ['pt' => 'Estrela massiva', 'en' => 'Massive star'],
        'initial_mass_solar' => 15.0,
        'metallicity_z' => 0.014,
        'lifespan_myr' => 12.0,
        'final_remnant' => StellarRemnant::NeutronStar,
        'is_preset' => true,
        'status' => PublicationStatus::Published,
        'published_at' => now(),
    ]);

    Expedition::query()->create([
        'slug' => 'pulsar-beacons',
        'title' => ['pt' => 'Faróis de Pulsar', 'en' => 'Pulsar Beacons'],
        'tagline' => ['pt' => 'Relógios cósmicos', 'en' => 'Cosmic clocks'],
        'category' => ExpeditionCategory::StellarDeath,
        'accent' => BrandAccent::Amber,
        'estimated_minutes' => 5,
        'sort_order' => 1,
        'status' => PublicationStatus::Published,
        'published_at' => now(),
    ]);

    $this->getJson('/search?q=pulsar')
        ->assertOk()
        ->assertJsonCount(1, 'objects')
        ->assertJsonPath('objects.0.slug', 'vela-pulsar')
        ->assertJsonCount(1, 'models')
        ->assertJsonPath('models.0.slug', 'pulsar-progenitor')
        ->assertJsonCount(1, 'expeditions')
        ->assertJsonPath('expeditions.0.slug', 'pulsar-beacons');
});
