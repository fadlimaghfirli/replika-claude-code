<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('detail_artikel_jurnals', function (Blueprint $table) {
            $table->id();

            $table->foreignId('publikasi_id')
                ->unique() // 1-to-1
                ->constrained('publikasis')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();

            $table->string('nama_jurnal', 300);
            $table->string('issn', 9)->nullable()->comment('Format: XXXX-XXXX');
            $table->string('eissn', 9)->nullable()->comment('e-ISSN, format: XXXX-XXXX');
            $table->string('volume', 20)->nullable();
            $table->string('nomor', 20)->nullable();
            $table->string('halaman', 20)->nullable()->comment('Contoh: 123-145');
            $table->string('doi', 255)->nullable();
            $table->string('url_artikel', 500)->nullable();

            // Indeksasi / akreditasi jurnal
            $table->string('indeksasi', 100)->nullable()
                ->comment('Contoh: Scopus, SINTA 2, DOAJ, dsb');
            $table->string('akreditasi', 50)->nullable()
                ->comment('Contoh: Sinta 1, Sinta 2, ... Sinta 6');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('detail_artikel_jurnals');
    }
};
