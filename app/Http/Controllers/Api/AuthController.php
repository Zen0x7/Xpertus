<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Models\User;
use App\Services\JwtService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

final class AuthController extends Controller
{
    public function login(LoginRequest $request, JwtService $jwt): JsonResponse
    {
        $user = User::where('email', $request->validated('email'))->first();

        if ($user === null || ! Hash::check($request->validated('password'), $user->password)) {
            return response()->json(['message' => 'Credenciales inválidas.'], 401);
        }

        return response()->json([
            'user' => $this->userPayload($user),
            ...$jwt->issuePair($user),
        ]);
    }

    public function refresh(Request $request, JwtService $jwt): JsonResponse
    {
        $token = $request->input('refresh_token');
        $claims = is_string($token) ? $jwt->parse($token, 'refresh') : null;
        $user = $claims !== null ? User::find($claims->sub) : null;

        if ($user === null) {
            return response()->json(['message' => 'Refresh token inválido.'], 401);
        }

        return response()->json([
            'access_token' => $jwt->issue($user, 'access'),
            'token_type' => 'Bearer',
            'expires_in' => (int) config('jwt.ttl'),
        ]);
    }

    public function me(Request $request): JsonResponse
    {
        /** @var User $user */
        $user = $request->user();

        return response()->json(['user' => $this->userPayload($user)]);
    }

    public function logout(): JsonResponse
    {
        return response()->json(['message' => 'Sesión cerrada.']);
    }

    /**
     * @return array{id: int, name: string, email: string}
     */
    private function userPayload(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
        ];
    }
}
