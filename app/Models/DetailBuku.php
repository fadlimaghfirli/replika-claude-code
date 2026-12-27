<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DetailBuku extends Model
{
    protected $fillable = [
        'publikasi_id', 'isbn', 'penerbit', 'kota_terbit',
        'edisi', 'jumlah_halaman', 'url_buku',
    ];

    protected function casts(): array
    {
        return ['jumlah_halaman' => 'integer'];
    }

    public function publikasi(): BelongsTo
    {
        return $this->belongsTo(Publikasi::class, 'publikasi_id');
    }
}
