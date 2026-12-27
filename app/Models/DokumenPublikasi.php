<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class DokumenPublikasi extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'publikasi_id', 'jenis_dokumen', 'nama_file_asli',
        'path_file', 'ukuran_file', 'mime_type', 'uploaded_by',
    ];

    protected function casts(): array
    {
        return ['ukuran_file' => 'integer'];
    }

    public function publikasi(): BelongsTo
    {
        return $this->belongsTo(Publikasi::class, 'publikasi_id');
    }

    public function uploader(): BelongsTo
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }

    /** URL publik file (via storage link) */
    public function getUrlAttribute(): string
    {
        return asset('storage/' . $this->path_file);
    }

    /** Ukuran file dalam format human-readable */
    public function getUkuranReadableAttribute(): string
    {
        $bytes = $this->ukuran_file ?? 0;
        if ($bytes < 1024) return $bytes . ' B';
        if ($bytes < 1048576) return round($bytes / 1024, 1) . ' KB';
        return round($bytes / 1048576, 1) . ' MB';
    }
}
