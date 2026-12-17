<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\EvolutionPhase;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EvolutionStage extends Model
{
    protected $fillable = [
        'stellar_model_id',
        'stage_order',
        'phase',
        'title',
        'age_myr',
        'duration_myr',
        'surface_temp_k',
        'luminosity_solar',
        'radius_solar',
        'color_hex',
        'narrative',
        'physics_notes',
    ];

    protected function casts(): array
    {
        return [
            'stage_order' => 'integer',
            'phase' => EvolutionPhase::class,
            'title' => 'array',
            'age_myr' => 'float',
            'duration_myr' => 'float',
            'surface_temp_k' => 'float',
            'luminosity_solar' => 'float',
            'radius_solar' => 'float',
            'narrative' => 'array',
            'physics_notes' => 'array',
        ];
    }

    /** @return BelongsTo<StellarModel, $this> */
    public function stellarModel(): BelongsTo
    {
        return $this->belongsTo(StellarModel::class);
    }
}
