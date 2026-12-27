<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('publikasi_authors', function (Blueprint $table) {
            $table->id();

            $table->foreignId('publikasi_id')
                ->constrained('publikasis')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();

            $table->foreignId('user_id')
                ->constrained('users')
                ->cascadeOnUpdate()
                ->restrictOnDelete();

            // Urutan penulisan (1 = penulis pertama/ketua)
            $table->unsignedTinyInteger('urutan')->default(1);

            $table->enum('peran', ['ketua', 'anggota'])->default('anggota');

            // Status klaim penulis yang diundang
            $table->enum('status_klaim', ['claimed', 'pending', 'rejected'])->default('pending');

            // Waktu penulis merespons undangan
            $table->timestamp('responded_at')->nullable();

            // Catatan opsional dari pengundang
            $table->string('catatan_undangan', 500)->nullable();

            $table->timestamps();

            // Satu user hanya bisa jadi author sekali per publikasi
            $table->unique(['publikasi_id', 'user_id']);

            $table->index(['user_id', 'status_klaim']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('publikasi_authors');
    }
};
