<?php

declare(strict_types=1);

namespace App\Enums;

enum StellarRemnant: string
{
    case WhiteDwarf = 'white_dwarf';
    case NeutronStar = 'neutron_star';
    case BlackHole = 'black_hole';
    case PairInstabilitySn = 'pair_instability_sn';
}
