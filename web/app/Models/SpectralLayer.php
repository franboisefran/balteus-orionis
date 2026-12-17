<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\SpectralBand;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SpectralLayer extends Model
{
    protected $fillable = [
        'celestial_object_id',
        'band',
        'mission',
        'instrument',
        'wavelength_label',
        'title',
        'description',
        'image_path',
        'fits_source_url',
        'credit',
        'captured_at',
        'sort_order',
        'is_default',
    ];

    protected function casts(): array
    {
        return [
            'band' => SpectralBand::class,
            'title' => 'array',
            'description' => 'array',
            'captured_at' => 'date',
            'sort_order' => 'integer',
            'is_default' => 'boolean',
        ];
    }

    /** @return BelongsTo<CelestialObject, $this> */
    public function celestialObject(): BelongsTo
    {
        return $this->belongsTo(CelestialObject::class);
    }
}
