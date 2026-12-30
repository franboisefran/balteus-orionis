<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class CuratorSeeder extends Seeder
{
    public const string DEFAULT_DEV_EMAIL = 'fran@balteus.local';

    public const string DEFAULT_DEV_PASSWORD = 'balteus-orionis';

    public function run(): void
    {
        $email = (string) config('balteus.studio_admin_email', '');
        $name = (string) config('balteus.studio_admin_name', 'Fran');
        $password = (string) config('balteus.studio_admin_password', '');

        if (app()->isProduction() && (
            $email === ''
            || $password === ''
            || $email === self::DEFAULT_DEV_EMAIL
            || $password === self::DEFAULT_DEV_PASSWORD
        )) {
            throw new RuntimeException(
                'Defina STUDIO_ADMIN_EMAIL e STUDIO_ADMIN_PASSWORD customizados antes de rodar o CuratorSeeder em produção'
            );
        }

        User::query()->updateOrCreate(
            ['email' => $email],
            [
                'name' => $name,
                'password' => $password,
            ],
        );
    }
}
