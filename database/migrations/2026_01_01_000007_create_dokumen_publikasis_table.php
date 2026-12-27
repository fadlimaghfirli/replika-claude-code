<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('dokumen_publikasis', function (Blueprint $table) {
            $table->id();

            $table->foreignId('publikasi_id')
                ->constrained('publikasis')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();

            // Jenis dokumen yang dilampirkan
            $table->enum('jenis_dokumen', [
                'naskah_lengkap',   // PDF fulltext / manuskrip
                'letter_of_acceptance', // LoA dari jurnal/penerbit
                'sertifikat_hki',   // Sertifikat DJKI
                'lampiran_pendukung', // Dokumen tambahan lainnya
            ]);

            $table->string('nama_file_asli', 255)->comment('Nama file saat diunggah pengguna');
            $table->string('path_file', 500)->comment('Path relatif di storage/app/public');
            $table->unsignedBigInteger('ukuran_file')->nullable()->comment('Ukuran dalam bytes');
            $table->string('mime_type', 100)->nullable();

            // Siapa yang mengunggah
            $table->foreignId('uploaded_by')
                ->constrained('users')
                ->cascadeOnUpdate()
                ->restrictOnDelete();

            $table->timestamps();
            $table->softDeletes();

            $table->index(['publikasi_id', 'jenis_dokumen']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('dokumen_publikasis');
    }
};
