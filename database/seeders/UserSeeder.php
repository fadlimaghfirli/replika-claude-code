<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // ── Admin ──────────────────────────────────────────────
        User::create([
            'name'           => 'Administrator REPLIKA',
            'email'          => 'admin@replika.test',
            'password'       => Hash::make('password'),
            'role'           => 'admin',
            'nim_nidn'       => null,
            'program_studi'  => null,
            'angkatan'       => null,
            'is_active'      => true,
            'email_verified_at' => now(),
        ]);

        // ── Dosen ──────────────────────────────────────────────
        User::create([
            'name'           => 'Dr. Rini Anggraini, M.Pd.',
            'email'          => 'rini.anggraini@replika.test',
            'password'       => Hash::make('password'),
            'role'           => 'dosen',
            'nim_nidn'       => '0012039001',
            'program_studi'  => 'Pendidikan Informatika',
            'angkatan'       => null,
            'is_active'      => true,
            'email_verified_at' => now(),
        ]);

        User::create([
            'name'           => 'Budi Santoso, S.Kom., M.T.',
            'email'          => 'budi.santoso@replika.test',
            'password'       => Hash::make('password'),
            'role'           => 'dosen',
            'nim_nidn'       => '0025118802',
            'program_studi'  => 'Pendidikan Informatika',
            'angkatan'       => null,
            'is_active'      => true,
            'email_verified_at' => now(),
        ]);

        // ── Mahasiswa ──────────────────────────────────────────
        $mahasiswas = [
            ['name' => 'Fadli Maghfirli',  'email' => 'fadli.m@replika.test',   'nim' => '20261001'],
            ['name' => 'Sarah Rahman',      'email' => 'sarah.r@replika.test',   'nim' => '20261002'],
            ['name' => 'Kevin Wijaya',      'email' => 'kevin.w@replika.test',   'nim' => '20261003'],
            ['name' => 'Nisa Fitriani',     'email' => 'nisa.f@replika.test',    'nim' => '20261004'],
            ['name' => 'Ahmad Rizky',       'email' => 'ahmad.r@replika.test',   'nim' => '20261005'],
        ];

        foreach ($mahasiswas as $mhs) {
            User::create([
                'name'           => $mhs['name'],
                'email'          => $mhs['email'],
                'password'       => Hash::make('password'),
                'role'           => 'mahasiswa',
                'nim_nidn'       => $mhs['nim'],
                'program_studi'  => 'Pendidikan Informatika',
                'angkatan'       => '2026',
                'is_active'      => true,
                'email_verified_at' => now(),
            ]);
        }
    }
}
