// resources/js/Pages/Dashboard/DosenDashboard.jsx
// Dosen = mirip MahasiswaDashboard, stat sedikit berbeda
import { Head, Link } from '@inertiajs/react';
import { Plus, FileText, CheckCircle2, Clock, Edit3, Bell } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatCard from '@/Components/Dashboard/StatCard';
import { StatusBadge, JenisBadge } from '@/Components/Dashboard/StatusBadge';

export default function DosenDashboard({ stats, publikasiTerbaru, undanganPending }) {
    return (
        <AuthenticatedLayout
            rightSidebar={
                <div className="space-y-3">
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
                    </div>
                    <div
                        className="p-4 rounded-2xl"
                        style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
                    >
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                            Sebagai dosen, Anda dapat mengajukan publikasi dan mengundang mahasiswa bimbingan sebagai co-author.
                        </p>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="p-6 space-y-6">
                <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium"
                    style={{ backgroundColor: 'var(--accent-50)', color: 'var(--accent-700)' }}
                >
                    <FileText size={14} /> Dashboard
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <StatCard label="Total Karya"  value={stats.total}    icon={<FileText size={16} color="var(--accent-600)" />}           iconBg="rgba(99,102,241,0.1)" />
                    <StatCard label="Disetujui"    value={stats.approved} icon={<CheckCircle2 size={16} color="var(--status-approved)" />}  iconBg="rgba(16,185,129,0.1)" trend="up" />
                    <StatCard label="Proses"       value={stats.pending}  icon={<Clock size={16} color="var(--status-pending)" />}          iconBg="rgba(59,130,246,0.1)" />
                    <StatCard label="Perlu Revisi" value={stats.revisi}   icon={<Edit3 size={16} color="var(--status-revisi)" />}           iconBg="rgba(245,158,11,0.1)" />
                </div>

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
                                        <button className="px-2.5 py-1 rounded-lg text-xs font-medium" style={{ backgroundColor: 'var(--status-approved)', color: 'white' }}>Terima</button>
                                        <button className="px-2.5 py-1 rounded-lg text-xs font-medium" style={{ backgroundColor: '#FEE2E2', color: '#991B1B' }}>Tolak</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Karya Saya</h2>
                        <Link href="/publikasi" className="text-xs no-underline hover:underline" style={{ color: 'var(--accent-600)' }}>
                            Lihat semua →
                        </Link>
                    </div>
                    <div className="space-y-2">
                        {publikasiTerbaru.map(p => (
                            <Link
                                key={p.id}
                                href={`/publikasi/${p.id}`}
                                className="flex items-center gap-3 p-3.5 rounded-xl no-underline transition-colors hover:bg-black/[0.02]"
                                style={{ border: '1px solid var(--border-subtle)' }}
                            >
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{p.judul}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{p.tahun}</span>
                                        <JenisBadge jenis={p.jenis} />
                                    </div>
                                </div>
                                <StatusBadge status={p.status} />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
