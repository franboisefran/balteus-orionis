<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('stellar_models', function (Blueprint $table): void {
            $table->id();
            $table->string('slug')->unique();
            $table->jsonb('name');
            $table->jsonb('summary')->nullable();
            $table->foreignId('reference_object_id')->nullable()->constrained('celestial_objects')->nullOnDelete();
            $table->double('initial_mass_solar');
            $table->double('metallicity_z')->default(0.014); // ~metalicidade solar de referência
            $table->double('lifespan_myr');
            $table->string('final_remnant')->index();
            $table->boolean('is_preset')->default(true);
            $table->string('status')->default('draft')->index();
            $table->timestampTz('published_at')->nullable();
            $table->timestampsTz();
        });

        Schema::create('evolution_stages', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('stellar_model_id')->constrained()->cascadeOnDelete();
            $table->unsignedSmallInteger('stage_order');
            $table->string('phase')->index();
            $table->jsonb('title');
            $table->double('age_myr');
            $table->double('duration_myr')->nullable();
            $table->double('surface_temp_k');
            $table->double('luminosity_solar');
            $table->double('radius_solar');
            $table->string('color_hex', 7);
            $table->jsonb('narrative')->nullable();
            $table->jsonb('physics_notes')->nullable();
            $table->timestampsTz();

            $table->unique(['stellar_model_id', 'stage_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('evolution_stages');
        Schema::dropIfExists('stellar_models');
    }
};
