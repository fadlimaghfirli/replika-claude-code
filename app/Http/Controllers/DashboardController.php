<?php

namespace App\Http\Controllers;

use App\Models\Publikasi;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();

        return match ($user->role) {
            'admin'     => $this->adminDashboard(),
            'dosen'     => $this->dosenDashboard($user),
            default     => $this->mahasiswaDashboard($user),
        };
    }

    private function adminDashboard(): Response
    {
        $totalPublikasi   = Publikasi::count();
        $menungguValidasi = Publikasi::where('status', 'pending')->count();
        $mahasiswaAktif   = User::where('role', 'mahasiswa')->where('is_active', true)->count();
        $perluRevisi      = Publikasi::where('status', 'revisi')->count();

        // Data grafik bulanan tahun ini
        $tahun = now()->year;
        $bulanan = Publikasi::selectRaw('MONTH(created_at) as bulan, COUNT(*) as total')
            ->whereYear('created_at', $tahun)
            ->where('status', 'approved')
            ->groupBy('bulan')
            ->pluck('total', 'bulan')
            ->toArray();

        // Isi bulan yang kosong dengan 0
        $chartData = array_map(
            fn($b) => ['bulan' => $b, 'total' => $bulanan[$b] ?? 0],
            range(1, 12)
        );

        // Pengajuan terbaru
        $pengajuanTerbaru = Publikasi::with(['creator', 'authors.user'])
            ->whereIn('status', ['pending', 'revisi'])
            ->latest()
            ->take(5)
            ->get()
            ->map(fn($p) => [
                'id'              => $p->id,
                'kode'            => $p->kode_pengajuan,
                'judul'           => $p->judul,
                'jenis'           => $p->jenis_karya,
                'status'          => $p->status,
                'pengaju'         => $p->creator?->name,
                'created_at'      => $p->created_at->diffForHumans(),
            ]);

        return Inertia::render('Dashboard/AdminDashboard', [
            'stats' => [
                'total_publikasi'    => $totalPublikasi,
                'menunggu_validasi'  => $menungguValidasi,
                'mahasiswa_aktif'    => $mahasiswaAktif,
                'perlu_revisi'       => $perluRevisi,
            ],
            'chartData'        => $chartData,
            'tahun'            => $tahun,
            'pengajuanTerbaru' => $pengajuanTerbaru,
        ]);
    }

    private function dosenDashboard(User $user): Response
    {
        $myPublikasi = Publikasi::where('created_by', $user->id)
            ->orWhereHas('authors', fn($q) => $q->where('user_id', $user->id)->where('status_klaim', 'claimed'))
            ->get();

        return Inertia::render('Dashboard/DosenDashboard', [
            'stats' => [
                'total'    => $myPublikasi->count(),
                'approved' => $myPublikasi->where('status', 'approved')->count(),
                'pending'  => $myPublikasi->whereIn('status', ['pending', 'draft'])->count(),
                'revisi'   => $myPublikasi->where('status', 'revisi')->count(),
            ],
            'publikasiTerbaru' => Publikasi::where('created_by', $user->id)
                ->latest()->take(5)->get()->map(fn($p) => [
                    'id'     => $p->id,
                    'kode'   => $p->kode_pengajuan,
                    'judul'  => $p->judul,
                    'jenis'  => $p->jenis_karya,
                    'status' => $p->status,
                    'tahun'  => $p->tahun,
                ]),
            'undanganPending' => $user->publikasiAuthors()
                ->where('status_klaim', 'pending')
                ->with('publikasi.creator')
                ->take(5)->get()->map(fn($a) => [
                    'id'     => $a->id,
                    'judul'  => $a->publikasi?->judul,
                    'dari'   => $a->publikasi?->creator?->name,
                    'urutan' => $a->urutan,
                ]),
        ]);
    }

    private function mahasiswaDashboard(User $user): Response
    {
        $myPublikasi = Publikasi::where('created_by', $user->id)->get();

        return Inertia::render('Dashboard/MahasiswaDashboard', [
            'stats' => [
                'total'    => $myPublikasi->count(),
                'approved' => $myPublikasi->where('status', 'approved')->count(),
                'draft'    => $myPublikasi->where('status', 'draft')->count(),
                'revisi'   => $myPublikasi->where('status', 'revisi')->count(),
            ],
            'publikasiTerbaru' => $myPublikasi->sortByDesc('created_at')->take(5)->values()
                ->map(fn($p) => [
                    'id'     => $p->id,
                    'kode'   => $p->kode_pengajuan,
                    'judul'  => $p->judul,
                    'jenis'  => $p->jenis_karya,
                    'status' => $p->status,
                    'tahun'  => $p->tahun,
                ]),
            'undanganPending' => $user->publikasiAuthors()
                ->where('status_klaim', 'pending')
                ->with('publikasi.creator')
                ->take(5)->get()->map(fn($a) => [
                    'id'     => $a->id,
                    'judul'  => $a->publikasi?->judul,
                    'dari'   => $a->publikasi?->creator?->name,
                    'urutan' => $a->urutan,
                ]),
        ]);
    }
}
