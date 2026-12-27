<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PublikasiRiwayatStatus extends Model
{
    // Append-only: hanya created_at, tidak ada updated_at
    const UPDATED_AT = null;

    protected $fillable = [
        'publikasi_id', 'from_status', 'to_status',
        'catatan', 'actor_id',
    ];

    protected function casts(): array
    {
        return ['created_at' => 'datetime'];
    }

    public function publikasi(): BelongsTo
    {
        return $this->belongsTo(Publikasi::class, 'publikasi_id');
    }

    public function actor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actor_id');
    }

    /** Label warna untuk badge status di timeline */
    public function getBadgeColorAttribute(): string
    {
        return match ($this->to_status) {
            'approved'  => 'green',
            'pending'   => 'blue',
            'revisi'    => 'amber',
            'rejected'  => 'red',
            'draft'     => 'gray',
            default     => 'gray',
        };
    }
}
