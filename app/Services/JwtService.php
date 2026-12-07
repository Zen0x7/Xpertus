<?php

namespace App\Services;

use App\Models\User;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Throwable;

final class JwtService
{
    /**
     * @return array{access_token: string, refresh_token: string, token_type: string, expires_in: int}
     */
    public function issuePair(User $user): array
    {
        return [
            'access_token' => $this->issue($user, 'access'),
            'refresh_token' => $this->issue($user, 'refresh'),
            'token_type' => 'Bearer',
            'expires_in' => (int) config('jwt.ttl'),
        ];
    }

    public function issue(User $user, string $type): string
    {
        $now = time();
        $ttl = $type === 'refresh' ? (int) config('jwt.refresh_ttl') : (int) config('jwt.ttl');

        return JWT::encode([
            'iss' => config('app.url'),
            'sub' => (string) $user->id,
            'iat' => $now,
            'exp' => $now + $ttl,
            'typ' => $type,
        ], $this->secret(), (string) config('jwt.algo'));
    }

    public function parse(string $token, string $type): ?object
    {
        try {
            $claims = JWT::decode($token, new Key($this->secret(), (string) config('jwt.algo')));
        } catch (Throwable) {
            return null;
        }

        if (($claims->typ ?? null) !== $type || ! isset($claims->sub)) {
            return null;
        }

        return $claims;
    }

    private function secret(): string
    {
        return (string) config('jwt.secret');
    }
}
