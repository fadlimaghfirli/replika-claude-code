<?php

// routes/web.php
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use Illuminate\Support\Facades\Route;

// ── Auth ──────────────────────────────────────────────────
Route::middleware('guest')->group(function () {
    Route::get('login', [AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('login', [AuthenticatedSessionController::class, 'store']);
});

Route::middleware('auth')->group(function () {
    Route::post('logout', [AuthenticatedSessionController::class, 'destroy'])->name('logout');
});

// ── Dashboard (semua role, terautentikasi) ─────────────────
Route::middleware('auth')->group(function () {
    Route::get('/', fn() => redirect()->route('dashboard'));
    Route::get('/dashboard', DashboardController::class)->name('dashboard');
});

// ── Admin-only ─────────────────────────────────────────────
Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/pengguna',    fn() => inertia('Admin/Pengguna'))->name('pengguna');
    Route::get('/master',      fn() => inertia('Admin/Master'))->name('master');
    Route::get('/pengaturan',  fn() => inertia('Admin/Pengaturan'))->name('pengaturan');
    Route::get('/laporan',     fn() => inertia('Admin/Laporan'))->name('laporan');
});

// ── Internal (mahasiswa + dosen + admin) ───────────────────
Route::middleware(['auth', 'role:mahasiswa,dosen,admin'])->group(function () {
    Route::get('/publikasi', fn() => inertia('Publikasi/Index'))->name('publikasi.index');
});
