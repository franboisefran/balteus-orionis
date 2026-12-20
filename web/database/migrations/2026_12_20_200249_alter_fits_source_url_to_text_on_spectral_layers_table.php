<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('spectral_layers', function (Blueprint $table): void {
            $table->text('fits_source_url')->nullable()->change();
        });
    }

    public function down(): void
    {
        Schema::table('spectral_layers', function (Blueprint $table): void {
            $table->string('fits_source_url')->nullable()->change();
        });
    }
};
