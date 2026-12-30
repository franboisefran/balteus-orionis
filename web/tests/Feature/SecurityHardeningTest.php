<?php

declare(strict_types=1);

namespace Tests\Feature;

use Database\Seeders\CuratorSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Config;
use RuntimeException;
use Tests\TestCase;

class SecurityHardeningTest extends TestCase
{
    use RefreshDatabase;

    public function test_responses_include_security_headers_and_csp(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $response->assertHeader('X-Content-Type-Options', 'nosniff');
        $response->assertHeader('X-Frame-Options', 'DENY');
        $response->assertHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->assertHeader('Cross-Origin-Opener-Policy', 'same-origin');
        $response->assertHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');

        $csp = (string) $response->headers->get('Content-Security-Policy');
        $this->assertStringContainsString("frame-ancestors 'none'", $csp);
        $this->assertStringContainsString("object-src 'none'", $csp);
        $this->assertStringContainsString("script-src 'self'", $csp);
    }

    public function test_studio_endpoints_require_authentication(): void
    {
        $this->get('/studio')->assertRedirect('/studio/login');
        $this->get('/studio/simbad/lookup?q=M42')->assertRedirect('/studio/login');
        $this->post('/studio/objects', [])->assertRedirect('/studio/login');
    }

    public function test_studio_login_is_rate_limited(): void
    {
        $payload = [
            'email' => 'intruder@example.test',
            'password' => 'wrong-password',
        ];

        for ($attempt = 1; $attempt <= 5; $attempt++) {
            $this->post('/studio/login', $payload)->assertStatus(302);
        }

        $this->post('/studio/login', $payload)->assertStatus(429);
    }

    public function test_curator_seeder_refuses_default_credentials_in_production(): void
    {
        Config::set('balteus.studio_admin_email', CuratorSeeder::DEFAULT_DEV_EMAIL);
        Config::set('balteus.studio_admin_password', CuratorSeeder::DEFAULT_DEV_PASSWORD);

        $this->app->detectEnvironment(fn (): string => 'production');

        try {
            $this->expectException(RuntimeException::class);
            (new CuratorSeeder)->run();
        } finally {
            $this->app->detectEnvironment(fn (): string => 'testing');
        }
    }
}
