<?php

declare(strict_types=1);

namespace App\Enums;

enum CelestialObjectType: string
{
    case Nebula = 'nebula';
    case SupernovaRemnant = 'supernova_remnant';
    case Star = 'star';
    case BlackHole = 'black_hole';
    case Galaxy = 'galaxy';
    case StarCluster = 'star_cluster';
}
