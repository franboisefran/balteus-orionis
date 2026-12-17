<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\PublicationStatus;
use App\Enums\StellarRemnant;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class StellarModel extends Model
{
    protected $fillable = [
        'slug',
        'name',
        'summary',
        'reference_object_id',
        'initial_mass_solar',
        'metallicity_z',
        'lifespan_myr',
        'final_remnant',
        'is_preset',
        'status',
        'published_at',
    ];

    protected function casts(): array
    {
        return [
            'name' => 'array',
            'summary' => 'array',
            'initial_mass_solar' => 'float',
            'metallicity_z' => 'float',
            'lifespan_myr' => 'float',
            'final_remnant' => StellarRemnant::class,
            'is_preset' => 'boolean',
            'status' => PublicationStatus::class,
            'published_at' => 'datetime',
        ];
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /** @return BelongsTo<CelestialObject, $this> */
    public function referenceObject(): BelongsTo
    {
        return $this->belongsTo(CelestialObject::class, 'reference_object_id');
    }

    /** @return HasMany<EvolutionStage, $this> */
    public function evolutionStages(): HasMany
    {
        return $this->hasMany(EvolutionStage::class)->orderBy('stage_order');
    }

    /** @param Builder<self> $query */
    public function scopePublished(Builder $query): void
    {
        $query->where('status', PublicationStatus::Published);
    }
}
