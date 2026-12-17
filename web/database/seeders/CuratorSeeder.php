<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class CuratorSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => (string) env('STUDIO_ADMIN_EMAIL', 'fran@balteus.local')],
            [
                'name' => (string) env('STUDIO_ADMIN_NAME', 'Fran'),
                'password' => (string) env('STUDIO_ADMIN_PASSWORD', 'balteus-orionis'),
            ],
        );
    }
}
