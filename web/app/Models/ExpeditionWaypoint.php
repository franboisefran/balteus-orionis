<?php

declare(strict_types=1);

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class ExpeditionWaypoint extends Model
{
    protected $fillable = [
        'expedition_id',
        'step_order',
        'title',
        'distance_label',
        'telemetry',
        'narrative',
        'deep_dive',
        'visual_preset',
    ];

    protected function casts(): array
    {
        return [
            'step_order' => 'integer',
            'title' => 'array',
            'distance_label' => 'array',
            'telemetry' => 'array',
            'narrative' => 'array',
            'deep_dive' => 'array',
            'visual_preset' => 'array',
        ];
    }

    /** @return BelongsTo<Expedition, $this> */
    public function expedition(): BelongsTo
    {
        return $this->belongsTo(Expedition::class);
    }
}
