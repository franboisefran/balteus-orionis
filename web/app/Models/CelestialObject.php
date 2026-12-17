<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\CelestialObjectType;
use App\Enums\PublicationStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CelestialObject extends Model
{
    protected $fillable = [
        'slug',
        'catalog_id',
        'name',
        'tagline',
        'object_type',
        'constellation',
        'ra_deg',
        'dec_deg',
        'distance_ly',
        'distance_label',
        'apparent_magnitude',
        'spectral_class',
        'physical_metrics',
        'layers_content',
        'hero_image_path',
        'is_featured',
        'status',
        'published_at',
    ];

    protected function casts(): array
    {
        return [
            'name' => 'array',
            'tagline' => 'array',
            'object_type' => CelestialObjectType::class,
            'ra_deg' => 'float',
            'dec_deg' => 'float',
            'distance_ly' => 'float',
            'distance_label' => 'array',
            'apparent_magnitude' => 'float',
            'physical_metrics' => 'array',
            'layers_content' => 'array',
            'is_featured' => 'boolean',
            'status' => PublicationStatus::class,
            'published_at' => 'datetime',
        ];
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /** @return HasMany<SpectralLayer, $this> */
    public function spectralLayers(): HasMany
    {
        return $this->hasMany(SpectralLayer::class)->orderBy('sort_order');
    }

    /** @return HasMany<PipelineRun, $this> */
    public function pipelineRuns(): HasMany
    {
        return $this->hasMany(PipelineRun::class)->latest();
    }

    /** @return HasMany<StellarModel, $this> */
    public function stellarModels(): HasMany
    {
        return $this->hasMany(StellarModel::class, 'reference_object_id');
    }

    /** @return HasMany<Expedition, $this> */
    public function expeditions(): HasMany
    {
        return $this->hasMany(Expedition::class, 'target_object_id');
    }

    /** @param Builder<self> $query */
    public function scopePublished(Builder $query): void
    {
        $query->where('status', PublicationStatus::Published);
    }
}
