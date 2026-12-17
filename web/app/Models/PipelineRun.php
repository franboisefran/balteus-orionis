<?php

declare(strict_types=1);

namespace App\Models;

use App\Enums\PipelineRunStatus;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Str;

class PipelineRun extends Model
{
    protected $fillable = [
        'run_uuid',
        'celestial_object_id',
        'target_query',
        'pipeline_name',
        'status',
        'params',
        'output_manifest',
        'error_message',
        'started_at',
        'finished_at',
    ];

    protected function casts(): array
    {
        return [
            'status' => PipelineRunStatus::class,
            'params' => 'array',
            'output_manifest' => 'array',
            'started_at' => 'datetime',
            'finished_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (self $run): void {
            $run->run_uuid ??= (string) Str::uuid();
        });
    }

    /** @return BelongsTo<CelestialObject, $this> */
    public function celestialObject(): BelongsTo
    {
        return $this->belongsTo(CelestialObject::class);
    }
}
