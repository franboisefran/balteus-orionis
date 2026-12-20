<?php

declare(strict_types=1);

use App\Enums\CelestialObjectType;
use App\Enums\ExpeditionCategory;
use App\Enums\PublicationStatus;
use App\Enums\SpectralBand;
use App\Models\CelestialObject;
use App\Models\Expedition;
use App\Models\SpectralLayer;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;

it('protects studio routes from guests and allows authenticated curation actions', function (): void {
    $this->get('/studio')->assertRedirect();
    $this->get('/studio/objects/create')->assertRedirect();
    $this->get('/studio/login')->assertOk();

    $user = User::factory()->create();

    $object = CelestialObject::query()->create([
        'slug' => 'studio-test-star',
        'catalog_id' => 'HD 12345',
        'object_type' => CelestialObjectType::Exoplanet,
        'name' => ['pt' => 'Planeta Teste', 'en' => 'Test Planet'],
        'status' => PublicationStatus::Draft,
    ]);

    $layerA = SpectralLayer::query()->create([
        'celestial_object_id' => $object->id,
        'band' => SpectralBand::Optical,
        'mission' => 'DSS2',
        'title' => ['pt' => 'Óptico', 'en' => 'Optical'],
        'image_path' => '/media/atlas/studio-test-star/optical.webp',
        'sort_order' => 1,
        'is_default' => true,
    ]);

    $layerB = SpectralLayer::query()->create([
        'celestial_object_id' => $object->id,
        'band' => SpectralBand::Infrared,
        'mission' => 'AllWISE',
        'title' => ['pt' => 'Infravermelho', 'en' => 'Infrared'],
        'image_path' => '/media/atlas/studio-test-star/ir.webp',
        'sort_order' => 2,
        'is_default' => false,
    ]);

    $this->actingAs($user)
        ->get('/studio')
        ->assertOk();

    $this->actingAs($user)
        ->get(route('studio.objects.edit', $object))
        ->assertOk();

    $this->actingAs($user)
        ->patch(route('studio.layers.default', [$object, $layerB]))
        ->assertRedirect();

    expect($object->fresh()->hero_image_path)->toBe('/media/atlas/studio-test-star/ir.webp');
    expect($layerA->fresh()->is_default)->toBeFalse();
    expect($layerB->fresh()->is_default)->toBeTrue();

    $this->actingAs($user)
        ->put(route('studio.layers.update', [$object, $layerB]), [
            'title' => ['pt' => 'AllWISE Atualizado', 'en' => 'Updated AllWISE'],
            'description' => ['pt' => 'Poeira quente', 'en' => 'Warm dust'],
            'wavelength_label' => '3.4–22 μm',
            'credit' => 'NASA / WISE',
        ])
        ->assertRedirect();

    expect($layerB->fresh()->title['pt'])->toBe('AllWISE Atualizado');

    $this->actingAs($user)
        ->delete(route('studio.objects.destroy', $object))
        ->assertRedirect(route('studio.index'));

    expect(CelestialObject::query()->whereKey($object->id)->exists())->toBeFalse();
});

it('seeds 150 celestial objects across 14 categories and 18 expeditions across 5 categories idempotently', function (): void {
    $this->seed(DatabaseSeeder::class);

    expect(CelestialObject::query()->count())->toBe(150);

    $seededTypes = CelestialObject::query()
        ->distinct()
        ->pluck('object_type')
        ->map(fn ($type) => $type instanceof CelestialObjectType ? $type->value : (string) $type)
        ->sort()
        ->values()
        ->all();

    $allEnumTypes = collect(CelestialObjectType::cases())
        ->map(fn (CelestialObjectType $case) => $case->value)
        ->sort()
        ->values()
        ->all();

    expect($seededTypes)->toEqual($allEnumTypes);

    expect(Expedition::query()->count())->toBe(18);

    $seededExpCategories = Expedition::query()
        ->distinct()
        ->pluck('category')
        ->map(fn ($cat) => $cat instanceof ExpeditionCategory ? $cat->value : (string) $cat)
        ->sort()
        ->values()
        ->all();

    $allExpCategories = collect(ExpeditionCategory::cases())
        ->map(fn (ExpeditionCategory $case) => $case->value)
        ->sort()
        ->values()
        ->all();

    expect($seededExpCategories)->toEqual($allExpCategories);

    // Re-executar o seeder deve manter exatamente os mesmos totais
    $this->seed(DatabaseSeeder::class);
    expect(CelestialObject::query()->count())->toBe(150);
    expect(Expedition::query()->count())->toBe(18);
});
