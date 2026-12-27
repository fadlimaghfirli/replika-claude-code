<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DetailArtikelJurnal extends Model
{
    protected $fillable = [
        'publikasi_id', 'nama_jurnal', 'issn', 'eissn',
        'volume', 'nomor', 'halaman', 'doi', 'url_artikel',
        'indeksasi', 'akreditasi',
    ];

    public function publikasi(): BelongsTo
    {
        return $this->belongsTo(Publikasi::class, 'publikasi_id');
    }
}
