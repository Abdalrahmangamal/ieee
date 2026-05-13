<?php

namespace Tests\Feature;

// use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    public function test_the_root_redirects_to_the_signal_assessment(): void
    {
        $response = $this->get('/');

        $response->assertRedirect('/signal');
    }

    public function test_signal_options_endpoint_returns_the_form_map(): void
    {
        $response = $this->getJson('/api/signal/options');

        $response
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonStructure([
                'data' => [
                    'identity_options',
                    'goal_options',
                    'paths',
                    'user_type_to_path',
                ],
            ]);
    }
}
