<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable, SoftDeletes;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
        'nim_nidn',
        'program_studi',
        'angkatan',
        'avatar',
        'is_active',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password'          => 'hashed',
            'is_active'         => 'boolean',
        ];
    }

    // ── Helpers ──────────────────────────────────────────────

    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }

    public function isDosen(): bool
    {
        return $this->role === 'dosen';
    }

    public function isMahasiswa(): bool
    {
        return $this->role === 'mahasiswa';
    }

    // ── Relasi ───────────────────────────────────────────────

    /** Publikasi yang dibuat oleh user ini */
    public function publikasis(): HasMany
    {
        return $this->hasMany(Publikasi::class, 'created_by');
    }

    /** Semua entri authorship user ini (lintas publikasi) */
    public function publikasiAuthors(): HasMany
    {
        return $this->hasMany(PublikasiAuthor::class, 'user_id');
    }

    /** Riwayat aksi yang dilakukan user ini */
    public function riwayatStatuses(): HasMany
    {
        return $this->hasMany(PublikasiRiwayatStatus::class, 'actor_id');
    }
}
