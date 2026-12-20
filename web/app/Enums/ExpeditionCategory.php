<?php

declare(strict_types=1);

namespace App\Enums;

enum ExpeditionCategory: string
{
    case BlackHole = 'black_hole';
    case CosmicScale = 'cosmic_scale';
    case RelativisticTime = 'relativistic_time';
    case StellarDeath = 'stellar_death';
    case PlanetaryWorlds = 'planetary_worlds';
}
