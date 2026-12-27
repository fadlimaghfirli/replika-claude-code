// resources/js/Pages/Dashboard/MahasiswaDashboard.jsx
import { Head, Link } from '@inertiajs/react';
import { Plus, FileText, CheckCircle2, Clock, Edit3, Bell } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatCard from '@/Components/Dashboard/StatCard';
import { StatusBadge, JenisBadge } from '@/Components/Dashboard/StatusBadge';
import { usePage } from '@inertiajs/react';

function RightPanel() {
    return (
        <div className="space-y-3">
            {/* Tombol Aksi */}
            <div
                className="p-4 rounded-2xl space-y-2"
                style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
            >
                <Link
                    href="/publikasi/ajukan"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold no-underline transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--accent-600)', color: 'white' }}
                >
                    <Plus size={15} /> Ajukan Karya Baru
                </Link>
                <Link
                    href="/publikasi?status=draft"
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium no-underline transition-colors hover:bg-black/5"
                    style={{ color: 'var(--text-secondary)', border: '1px solid var(--border-default)' }}
                >
                    <Edit3 size={15} /> Lanjutkan Draft
                </Link>
            </div>

            {/* Panduan Singkat */}
            <div
                className="p-4 rounded-2xl"
                style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
            >
                <h3 className="text-xs font-semibold mb-3" style={{ color: 'var(--text-secondary)' }}>
                    ALUR PENGAJUAN
                </h3>
                <ol className="space-y-2.5">
                    {[
                        'Pilih jenis & isi info dasar',
                        'Isi metadata khusus jenis karya',
                        'Tambahkan penulis & urutannya',
                        'Unggah dokumen & submit',
                    ].map((step, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                            <span
                                className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                                style={{ backgroundColor: 'var(--accent-100)', color: 'var(--accent-700)' }}
                            >
                                {i + 1}
                            </span>
                            <span className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {step}
                            </span>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    );
}

export default function MahasiswaDashboard({ stats, publikasiTerbaru, undanganPending }) {
    return (
        <AuthenticatedLayout rightSidebar={<RightPanel />}>
            <Head title="Dashboard" />

            <div className="p-6 space-y-6">
                {/* Breadcrumb */}
                <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium"
                    style={{ backgroundColor: 'var(--accent-50)', color: 'var(--accent-700)' }}
                >
                    <FileText size={14} /> Dashboard
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <StatCard label="Total Karya"   value={stats.total}    iconBg="rgba(99,102,241,0.1)"  icon={<FileText size={16} color="var(--accent-600)" />} />
                    <StatCard label="Disetujui"     value={stats.approved} trend="up" iconBg="rgba(16,185,129,0.1)" icon={<CheckCircle2 size={16} color="var(--status-approved)" />} />
                    <StatCard label="Proses/Draft"  value={stats.draft}    iconBg="rgba(59,130,246,0.1)"  icon={<Clock size={16} color="var(--status-pending)" />} />
                    <StatCard label="Perlu Revisi"  value={stats.revisi}   iconBg="rgba(245,158,11,0.1)"  icon={<Edit3 size={16} color="var(--status-revisi)" />} />
                </div>

                {/* Undangan Klaim */}
                {undanganPending.length > 0 && (
                    <div
                        className="p-4 rounded-2xl"
                        style={{ backgroundColor: 'var(--accent-50)', border: '1px solid var(--accent-200)' }}
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <Bell size={15} style={{ color: 'var(--accent-600)' }} />
                            <span className="text-sm font-semibold" style={{ color: 'var(--accent-700)' }}>
                                Undangan Klaim ({undanganPending.length})
                            </span>
                        </div>
                        <div className="space-y-2">
                            {undanganPending.map(u => (
                                <div
                                    key={u.id}
                                    className="flex items-center justify-between p-3 rounded-xl"
                                    style={{ backgroundColor: 'var(--bg-surface)' }}
                                >
                                    <div className="min-w-0">
                                        <p className="text-xs font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                                            {u.judul}
                                        </p>
                                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                            Dari: {u.dari} · Penulis ke-{u.urutan}
                                        </p>
                                    </div>
                                    <div className="flex gap-1.5 ml-3 flex-shrink-0">
                                        <button
                                            className="px-2.5 py-1 rounded-lg text-xs font-medium transition-opacity hover:opacity-80"
                                            style={{ backgroundColor: 'var(--status-approved)', color: 'white' }}
                                        >
                                            Terima
                                        </button>
                                        <button
                                            className="px-2.5 py-1 rounded-lg text-xs font-medium transition-opacity hover:opacity-80"
                                            style={{ backgroundColor: '#FEE2E2', color: '#991B1B' }}
                                        >
                                            Tolak
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Riwayat Publikasi */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                            Karya Saya
                        </h2>
                        <Link
                            href="/publikasi"
                            className="text-xs no-underline hover:underline"
                            style={{ color: 'var(--accent-600)' }}
                        >
                            Lihat semua →
                        </Link>
                    </div>

                    {publikasiTerbaru.length === 0 ? (
                        <div
                            className="flex flex-col items-center justify-center py-12 rounded-2xl text-center"
                            style={{ border: '2px dashed var(--border-default)' }}
                        >
                            <FileText size={32} style={{ color: 'var(--text-muted)', marginBottom: 8 }} />
                            <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                                Belum ada karya
                            </p>
                            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
                                Mulai ajukan karya pertamamu
                            </p>
                            <Link
                                href="/publikasi/ajukan"
                                className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold no-underline transition-opacity hover:opacity-90"
                                style={{ backgroundColor: 'var(--accent-600)', color: 'white' }}
                            >
                                + Ajukan Sekarang
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {publikasiTerbaru.map(p => (
                                <Link
                                    key={p.id}
                                    href={`/publikasi/${p.id}`}
                                    className="flex items-center gap-3 p-3.5 rounded-xl no-underline transition-colors hover:bg-black/[0.02]"
                                    style={{ border: '1px solid var(--border-subtle)' }}
                                >
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                                            {p.judul}
                                        </p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{p.tahun}</span>
                                            <JenisBadge jenis={p.jenis} />
                                            <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{p.kode}</span>
                                        </div>
                                    </div>
                                    <StatusBadge status={p.status} />
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
