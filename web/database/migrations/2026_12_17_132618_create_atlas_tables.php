<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('celestial_objects', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->string('catalog_id')->unique();
            $table->jsonb('name');
            $table->jsonb('tagline')->nullable();
            $table->string('object_type')->index();
            $table->string('constellation')->nullable()->index();
            $table->double('ra_deg')->nullable();
            $table->double('dec_deg')->nullable();
            $table->double('distance_ly')->nullable();
            $table->jsonb('distance_label')->nullable();
            $table->double('apparent_magnitude')->nullable();
            $table->string('spectral_class')->nullable();
            $table->jsonb('physical_metrics')->nullable();
            $table->jsonb('layers_content')->nullable();
            $table->string('hero_image_path')->nullable();
            $table->boolean('is_featured')->default(false)->index();
            $table->string('status')->default('draft')->index();
            $table->timestampTz('published_at')->nullable();
            $table->timestampsTz();
        });

        Schema::create('spectral_layers', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('celestial_object_id')->constrained()->cascadeOnDelete();
            $table->string('band')->index();
            $table->string('mission');
            $table->string('instrument')->nullable();
            $table->string('wavelength_label')->nullable();
            $table->jsonb('title');
            $table->jsonb('description')->nullable();
            $table->string('image_path');
            $table->string('fits_source_url')->nullable();
            $table->string('credit')->nullable();
            $table->date('captured_at')->nullable();
            $table->unsignedSmallInteger('sort_order')->default(0);
            $table->boolean('is_default')->default(false);
            $table->timestampsTz();

            $table->index(['celestial_object_id', 'band']);
            $table->index(['celestial_object_id', 'sort_order']);
        });

        Schema::create('pipeline_runs', function (Blueprint $table): void {
            $table->id();
            $table->uuid('run_uuid')->unique();
            $table->foreignId('celestial_object_id')->nullable()->constrained()->nullOnDelete();
            $table->string('target_query');
            $table->string('pipeline_name');
            $table->string('status')->default('queued')->index();
            $table->jsonb('params')->nullable();
            $table->jsonb('output_manifest')->nullable();
            $table->text('error_message')->nullable();
            $table->timestampTz('started_at')->nullable();
            $table->timestampTz('finished_at')->nullable();
            $table->timestampsTz();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pipeline_runs');
        Schema::dropIfExists('spectral_layers');
        Schema::dropIfExists('celestial_objects');
    }
};
