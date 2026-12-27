<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('detail_bukus', function (Blueprint $table) {
            $table->id();

            $table->foreignId('publikasi_id')
                ->unique()
                ->constrained('publikasis')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();

            $table->string('isbn', 20)->nullable()->comment('ISBN-10 atau ISBN-13');
            $table->string('penerbit', 200);
            $table->string('kota_terbit', 100)->nullable();
            $table->string('edisi', 50)->nullable()->comment('Contoh: Edisi 1, Revisi 2026');
            $table->unsignedSmallInteger('jumlah_halaman')->nullable();
            $table->string('url_buku', 500)->nullable()->comment('Link Google Books, penerbit, dsb');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('detail_bukus');
    }
};
