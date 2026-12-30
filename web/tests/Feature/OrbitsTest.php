<?php

declare(strict_types=1);

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class OrbitsTest extends TestCase
{
    use RefreshDatabase;

    public function test_orbits_instrument_page_renders_successfully(): void
    {
        $this->get('/orbits')
            ->assertOk()
            ->assertHeader('X-Frame-Options', 'DENY');
    }

    public function test_orbits_page_accepts_known_preset_and_ignores_unknown_one(): void
    {
        $this->get('/orbits?preset=figure-eight')->assertOk();
        $this->get('/orbits?preset=invalid-slug')->assertOk();
    }
}
