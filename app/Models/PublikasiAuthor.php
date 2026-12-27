<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PublikasiAuthor extends Model
{
    protected $fillable = [
        'publikasi_id', 'user_id', 'urutan', 'peran',
        'status_klaim', 'responded_at', 'catatan_undangan',
    ];

    protected function casts(): array
    {
        return [
            'responded_at' => 'datetime',
            'urutan'       => 'integer',
        ];
    }

    public function publikasi(): BelongsTo
    {
        return $this->belongsTo(Publikasi::class, 'publikasi_id');
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function isClaimed(): bool  { return $this->status_klaim === 'claimed'; }
    public function isPending(): bool  { return $this->status_klaim === 'pending'; }
    public function isRejected(): bool { return $this->status_klaim === 'rejected'; }
}
