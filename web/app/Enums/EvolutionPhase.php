<?php

declare(strict_types=1);

namespace App\Enums;

enum EvolutionPhase: string
{
    case Protostar = 'protostar';
    case MainSequence = 'main_sequence';
    case Subgiant = 'subgiant';
    case RedGiant = 'red_giant';
    case RedSupergiant = 'red_supergiant';
    case BlueSupergiant = 'blue_supergiant';
    case PlanetaryNebula = 'planetary_nebula';
    case Supernova = 'supernova';
    case Remnant = 'remnant';
}
