<?php

namespace App\Http\Middleware;

use App\Models\User;
use App\Services\JwtService;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

final class AuthenticateJwt
{
    public function __construct(private readonly JwtService $jwt)
    {
        //
    }

    /**
     * @param  Closure(Request): mixed  $next
     */
    public function handle(Request $request, Closure $next): mixed
    {
        $token = $request->bearerToken();
        $claims = $token !== null ? $this->jwt->parse($token, 'access') : null;
        $user = $claims !== null ? User::find($claims->sub) : null;

        if ($user === null) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        Auth::setUser($user);

        return $next($request);
    }
}
