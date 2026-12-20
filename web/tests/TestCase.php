<?php

declare(strict_types=1);

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        config()->set('inertia.testing.page_paths', [resource_path('js/Pages')]);
        config()->set('inertia.pages.paths', [resource_path('js/Pages')]);
        $this->app->forgetInstance('inertia.view-finder');

        $this->withoutVite();
    }
}
