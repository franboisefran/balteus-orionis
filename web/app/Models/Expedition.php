<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\BrandAccent;
use App\Enums\ExpeditionCategory;
use App\Enums\PublicationStatus;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Expedition extends Model
{
    protected $fillable = [
        'slug',
        'title',
        'tagline',
        'summary',
        'category',
        'accent',
        'target_object_id',
        'estimated_minutes',
        'sort_order',
        'status',
        'published_at',
    ];

    protected function casts(): array
    {
        return [
            'title' => 'array',
            'tagline' => 'array',
            'summary' => 'array',
            'category' => ExpeditionCategory::class,
            'accent' => BrandAccent::class,
            'estimated_minutes' => 'integer',
            'sort_order' => 'integer',
            'status' => PublicationStatus::class,
            'published_at' => 'datetime',
        ];
    }

    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /** @return BelongsTo<CelestialObject, $this> */
    public function targetObject(): BelongsTo
    {
        return $this->belongsTo(CelestialObject::class, 'target_object_id');
    }

    /** @return HasMany<ExpeditionWaypoint, $this> */
    public function waypoints(): HasMany
    {
        return $this->hasMany(ExpeditionWaypoint::class)->orderBy('step_order');
    }

    /** @param Builder<self> $query */
    public function scopePublished(Builder $query): void
    {
        $query->where('status', PublicationStatus::Published);
    }
}
