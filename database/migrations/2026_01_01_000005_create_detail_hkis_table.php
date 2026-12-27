<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('detail_hkis', function (Blueprint $table) {
            $table->id();

            $table->foreignId('publikasi_id')
                ->unique()
                ->constrained('publikasis')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();

            // Data permohonan
            $table->string('nomor_permohonan', 100)->nullable()
                ->comment('Nomor permohonan dari DJKI');
            $table->string('nomor_sertifikat', 100)->nullable()
                ->comment('Nomor sertifikat setelah approved oleh DJKI');

            // Tanggal
            $table->date('tanggal_pengumuman_pertama')->nullable();
            $table->date('tanggal_diterima')->nullable();

            // Geografis
            $table->string('kota', 100)->nullable();
            $table->string('negara', 100)->nullable()->default('Indonesia');

            // Khusus Paten, Merek, Desain Industri
            $table->text('klaim')->nullable()
                ->comment('Klaim untuk Paten; Kelas untuk Merek/Desain Industri');

            // Link/lampiran pendukung eksternal
            $table->string('url_sertifikat', 500)->nullable()
                ->comment('Link ke dokumen resmi DJKI atau repositori');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('detail_hkis');
    }
};
