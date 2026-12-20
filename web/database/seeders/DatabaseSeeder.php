<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $this->call([
            BalteusSeeder::class,
            AtlasExpansionSeeder::class,
            AtlasCosmicExpansionSeeder::class,
            AtlasReinforcementSeeder::class,
            AtlasExoticCatalogSeeder::class,
            AtlasSolarSystemSeeder::class,
            AtlasWave4DeepSkySeeder::class,
            AtlasWave4ExoticAndSolarSeeder::class,
            GenesisExpeditionsExpansionSeeder::class,
            GenesisExpeditionsCatalogSeeder::class,
            GenesisExpeditionsExpansionSeeder::class,
            GenesisExpeditionsCatalogSeeder::class,
            ExpeditionsWave2Seeder::class,
        ]);
    }
}
