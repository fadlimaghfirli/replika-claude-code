<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('publikasis', function (Blueprint $table) {
            $table->id();

            // Kode unik pengajuan, format: RPL-YYYY-XXXXX
            $table->string('kode_pengajuan', 20)->unique();

            $table->enum('jenis_karya', ['artikel_jurnal', 'buku', 'hki']);
            $table->enum('sub_jenis_hki', ['hak_cipta', 'paten', 'merek', 'desain_industri'])->nullable()
                ->comment('Hanya diisi jika jenis_karya = hki');

            $table->string('judul', 500);
            $table->text('abstrak_ringkas')->nullable();
            $table->year('tahun');

            $table->enum('status', ['draft', 'pending', 'revisi', 'approved', 'rejected'])
                ->default('draft');

            // Siapa yang membuat pengajuan ini
            $table->foreignId('created_by')
                ->constrained('users')
                ->cascadeOnUpdate()
                ->restrictOnDelete();

            // Catatan dari admin saat revisi/rejected (opsional, disimpan di riwayat juga)
            $table->text('catatan_admin')->nullable();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['status', 'jenis_karya']);
            $table->index(['created_by', 'status']);
            $table->index('tahun');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('publikasis');
    }
};
