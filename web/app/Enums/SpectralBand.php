<?php

declare(strict_types=1);

namespace App\Enums;

enum SpectralBand: string
{
    case Optical = 'optical';
    case Infrared = 'infrared';
    case Xray = 'xray';
    case Radio = 'radio';
    case Ultraviolet = 'ultraviolet';
    case Composite = 'composite';
}
