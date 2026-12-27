<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Tabel ini append-only — tidak ada update, tidak ada soft delete
        Schema::create('publikasi_riwayat_statuses', function (Blueprint $table) {
            $table->id();

            $table->foreignId('publikasi_id')
                ->constrained('publikasis')
                ->cascadeOnUpdate()
                ->cascadeOnDelete();

            $table->enum('from_status', ['draft', 'pending', 'revisi', 'approved', 'rejected'])
                ->nullable()->comment('Null jika ini adalah entri pertama (saat dibuat)');

            $table->enum('to_status', ['draft', 'pending', 'revisi', 'approved', 'rejected']);

            // Catatan wajib diisi saat to_status = revisi atau rejected
            $table->text('catatan')->nullable();

            // Siapa yang melakukan perubahan status
            $table->foreignId('actor_id')
                ->constrained('users')
                ->cascadeOnUpdate()
                ->restrictOnDelete();

            // Hanya created_at, tidak ada updated_at karena append-only
            $table->timestamp('created_at')->useCurrent();

            $table->index(['publikasi_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('publikasi_riwayat_statuses');
    }
};
