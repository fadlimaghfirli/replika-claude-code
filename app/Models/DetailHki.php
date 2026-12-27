<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class DetailHki extends Model
{
    protected $fillable = [
        'publikasi_id', 'nomor_permohonan', 'nomor_sertifikat',
        'tanggal_pengumuman_pertama', 'tanggal_diterima',
        'kota', 'negara', 'klaim', 'url_sertifikat',
    ];

    protected function casts(): array
    {
        return [
            'tanggal_pengumuman_pertama' => 'date',
            'tanggal_diterima'           => 'date',
        ];
    }

    public function publikasi(): BelongsTo
    {
        return $this->belongsTo(Publikasi::class, 'publikasi_id');
    }
}
