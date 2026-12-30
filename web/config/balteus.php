<?php

declare(strict_types=1);

return [
    'studio_admin_email' => env('STUDIO_ADMIN_EMAIL', 'fran@balteus.local'),
    'studio_admin_name' => env('STUDIO_ADMIN_NAME', 'Fran'),
    'studio_admin_password' => env('STUDIO_ADMIN_PASSWORD', 'balteus-orionis'),

    // Ex.: "*" quando atrás de Nginx/Caddy + Cloudflare na AWS
    'trusted_proxies' => env('TRUSTED_PROXIES'),
];
