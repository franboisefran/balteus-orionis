<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('expeditions', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->jsonb('title');
            $table->jsonb('tagline')->nullable();
            $table->jsonb('summary')->nullable();
            $table->string('category')->index();
            $table->string('accent')->default('cobalt');
            $table->foreignId('target_object_id')->nullable()->constrained('celestial_objects')->nullOnDelete();
            $table->unsignedSmallInteger('estimated_minutes')->default(5);
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->string('status')->default('draft')->index();
            $table->timestampTz('published_at')->nullable();
            $table->timestampsTz();
        });

        Schema::create('expedition_waypoints', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('expedition_id')->constrained()->cascadeOnDelete();
            $table->unsignedSmallInteger('step_order');
            $table->jsonb('title');
            $table->jsonb('distance_label')->nullable();
            $table->jsonb('telemetry')->nullable();
            $table->jsonb('narrative');
            $table->jsonb('deep_dive')->nullable();
            $table->jsonb('visual_preset')->nullable();
            $table->timestampsTz();

            $table->unique(['expedition_id', 'step_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('expedition_waypoints');
        Schema::dropIfExists('expeditions');
    }
};
