<?php

namespace Tests\Feature;

use App\Models\User;
use App\Services\JwtService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_returns_a_token_pair_and_the_user(): void
    {
        User::factory()->create([
            'email' => 'admin@xpertus.test',
            'password' => Hash::make('secret123456'),
        ]);

        $this->postJson('/api/auth/login', [
            'email' => 'admin@xpertus.test',
            'password' => 'secret123456',
        ])
            ->assertOk()
            ->assertJsonPath('user.email', 'admin@xpertus.test')
            ->assertJsonStructure(['access_token', 'refresh_token', 'token_type', 'expires_in']);
    }

    public function test_login_rejects_invalid_credentials(): void
    {
        User::factory()->create([
            'email' => 'admin@xpertus.test',
            'password' => Hash::make('secret123456'),
        ]);

        $this->postJson('/api/auth/login', [
            'email' => 'admin@xpertus.test',
            'password' => 'wrong',
        ])->assertUnauthorized();
    }

    public function test_me_returns_401_without_a_token(): void
    {
        $this->getJson('/api/auth/me')->assertUnauthorized();
    }

    public function test_me_returns_the_authenticated_user(): void
    {
        $user = User::factory()->create();
        $token = app(JwtService::class)->issue($user, 'access');

        $this->withToken($token)
            ->getJson('/api/auth/me')
            ->assertOk()
            ->assertJsonPath('user.email', $user->email);
    }

    public function test_refresh_returns_a_new_access_token(): void
    {
        $user = User::factory()->create();
        $refreshToken = app(JwtService::class)->issue($user, 'refresh');

        $this->postJson('/api/auth/refresh', ['refresh_token' => $refreshToken])
            ->assertOk()
            ->assertJsonStructure(['access_token', 'token_type', 'expires_in']);
    }
}
