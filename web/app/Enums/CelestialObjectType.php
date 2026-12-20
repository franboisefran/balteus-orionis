<?php

declare(strict_types=1);

namespace App\Enums;

enum CelestialObjectType: string
{
    case Nebula = 'nebula';
    case SupernovaRemnant = 'supernova_remnant';
    case Star = 'star';
    case StarSystem = 'star_system';
    case BlackHole = 'black_hole';
    case Quasar = 'quasar';
    case Galaxy = 'galaxy';
    case StarCluster = 'star_cluster';
    case Pulsar = 'pulsar';
    case Exoplanet = 'exoplanet';
    case GalaxyCluster = 'galaxy_cluster';
    case WhiteDwarf = 'white_dwarf';
    case BrownDwarf = 'brown_dwarf';
    case SolarBody = 'solar_body';
}
