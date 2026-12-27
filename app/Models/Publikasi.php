<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;

class Publikasi extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'kode_pengajuan',
        'jenis_karya',
        'sub_jenis_hki',
        'judul',
        'abstrak_ringkas',
        'tahun',
        'status',
        'created_by',
        'catatan_admin',
    ];

    protected function casts(): array
    {
        return [
            'tahun' => 'integer',
        ];
    }

    // ── Boot: auto-generate kode_pengajuan ───────────────────

    protected static function booted(): void
    {
        static::creating(function (Publikasi $publikasi) {
            if (empty($publikasi->kode_pengajuan)) {
                $tahun  = now()->year;
                $urutan = static::whereYear('created_at', $tahun)->count() + 1;
                $publikasi->kode_pengajuan = sprintf('RPL-%d-%05d', $tahun, $urutan);
            }
        });
    }

    // ── Helpers ──────────────────────────────────────────────

    public function isDraft(): bool      { return $this->status === 'draft'; }
    public function isPending(): bool    { return $this->status === 'pending'; }
    public function isApproved(): bool   { return $this->status === 'approved'; }
    public function needsRevisi(): bool  { return $this->status === 'revisi'; }

    // ── Relasi ───────────────────────────────────────────────

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function detailArtikelJurnal(): HasOne
    {
        return $this->hasOne(DetailArtikelJurnal::class, 'publikasi_id');
    }

    public function detailBuku(): HasOne
    {
        return $this->hasOne(DetailBuku::class, 'publikasi_id');
    }

    public function detailHki(): HasOne
    {
        return $this->hasOne(DetailHki::class, 'publikasi_id');
    }

    public function authors(): HasMany
    {
        return $this->hasMany(PublikasiAuthor::class, 'publikasi_id')
                    ->orderBy('urutan');
    }

    public function dokumens(): HasMany
    {
        return $this->hasMany(DokumenPublikasi::class, 'publikasi_id');
    }

    public function riwayatStatuses(): HasMany
    {
        return $this->hasMany(PublikasiRiwayatStatus::class, 'publikasi_id')
                    ->orderBy('created_at');
    }

    /** Shortcut: detail yang relevan berdasarkan jenis_karya */
    public function detail(): HasOne
    {
        return match ($this->jenis_karya) {
            'artikel_jurnal' => $this->detailArtikelJurnal(),
            'buku'           => $this->detailBuku(),
            'hki'            => $this->detailHki(),
            default          => $this->detailArtikelJurnal(),
        };
    }
}
