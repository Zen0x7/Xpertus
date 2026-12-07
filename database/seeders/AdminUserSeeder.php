<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use RuntimeException;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $email = config('admin.email');
        $password = config('admin.password');

        if (! is_string($email) || $email === '' || ! is_string($password) || $password === '') {
            throw new RuntimeException('Definí ADMIN_EMAIL y ADMIN_PASSWORD en .env antes de sembrar el admin.');
        }

        User::updateOrCreate(
            ['email' => $email],
            ['name' => 'Administrador', 'password' => $password],
        );
    }
}
