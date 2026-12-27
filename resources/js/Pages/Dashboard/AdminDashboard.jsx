// resources/js/Pages/Dashboard/AdminDashboard.jsx
import { Head, Link } from '@inertiajs/react';
import { TrendingUp, Clock, Users, AlertTriangle, ArrowRight, FileText } from 'lucide-react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import StatCard from '@/Components/Dashboard/StatCard';
import AreaChart from '@/Components/Dashboard/AreaChart';
import { StatusBadge, JenisBadge } from '@/Components/Dashboard/StatusBadge';

export default function AdminDashboard({ stats, chartData, tahun, pengajuanTerbaru }) {
    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="p-6 space-y-6">
                {/* Page breadcrumb */}
                <div className="flex items-center gap-2">
                    <div
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium"
                        style={{ backgroundColor: 'var(--accent-50)', color: 'var(--accent-700)' }}
                    >
                        <FileText size={14} />
                        Dashboard
                    </div>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <StatCard
                        label="Total Publikasi"
                        value={stats.total_publikasi}
                        trend="up"
                        trendLabel="+14% bulan ini"
                        iconBg="rgba(16,185,129,0.12)"
                        icon={<TrendingUp size={18} color="var(--status-approved)" />}
                    />
                    <StatCard
                        label="Menunggu Persetujuan"
                        value={stats.menunggu_validasi}
                        subtext="Butuh di validasi"
                        iconBg="rgba(245,158,11,0.12)"
                        icon={<Clock size={18} color="var(--status-revisi)" />}
                    />
                    <StatCard
                        label="Mahasiswa Aktif"
                        value={stats.mahasiswa_aktif}
                        trend="up"
                        trendLabel="+5% bulan ini"
                        iconBg="rgba(99,102,241,0.12)"
                        icon={<Users size={18} color="var(--accent-600)" />}
                    />
                </div>

                {/* Chart + Tabel berdampingan */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

                    {/* Area Chart — 3/5 lebar */}
                    <div
                        className="lg:col-span-3 p-5 rounded-2xl"
                        style={{ border: '1px solid var(--border-subtle)' }}
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h2 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                                    Publikasi Tahun Ini
                                </h2>
                                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                                    Monthly publication velocity
                                </p>
                            </div>
                            <span
                                className="text-xs px-2 py-1 rounded-lg"
                                style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-secondary)' }}
                            >
                                {tahun}
                            </span>
                        </div>
                        <AreaChart data={chartData} height={180} />
                    </div>

                    {/* Pengajuan Terbaru — 2/5 lebar */}
                    <div
                        className="lg:col-span-2 p-5 rounded-2xl flex flex-col"
                        style={{ border: '1px solid var(--border-subtle)' }}
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                                Perlu Validasi
                            </h2>
                            <Link
                                href="/publikasi"
                                className="flex items-center gap-1 text-xs no-underline hover:underline"
                                style={{ color: 'var(--accent-600)' }}
                            >
                                Lihat semua <ArrowRight size={12} />
                            </Link>
                        </div>

                        <div className="flex-1 space-y-3 overflow-y-auto scrollbar-thin">
                            {pengajuanTerbaru.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-24 text-center">
                                    <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                                        Tidak ada pengajuan menunggu
                                    </p>
                                </div>
                            ) : pengajuanTerbaru.map(p => (
                                <Link
                                    key={p.id}
                                    href={`/publikasi/${p.id}`}
                                    className="flex items-start gap-3 p-3 rounded-xl transition-colors no-underline hover:bg-black/[0.03]"
                                >
                                    <div className="flex-1 min-w-0">
                                        <p
                                            className="text-xs font-medium truncate"
                                            style={{ color: 'var(--text-primary)' }}
                                        >
                                            {p.judul}
                                        </p>
                                        <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                                            {p.pengaju} · {p.created_at}
                                        </p>
                                        <div className="flex items-center gap-1.5 mt-1.5">
                                            <JenisBadge jenis={p.jenis} />
                                            <StatusBadge status={p.status} />
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Perlu Revisi warning */}
                {stats.perlu_revisi > 0 && (
                    <div
                        className="flex items-center gap-3 px-4 py-3 rounded-xl"
                        style={{ backgroundColor: '#FEF3C7', border: '1px solid #FDE68A' }}
                    >
                        <AlertTriangle size={16} color="#B45309" />
                        <p className="text-sm" style={{ color: '#92400E' }}>
                            Ada <strong>{stats.perlu_revisi}</strong> publikasi sedang menunggu revisi dari pengaju.
                        </p>
                        <Link
                            href="/publikasi?status=revisi"
                            className="ml-auto text-xs font-medium no-underline hover:underline"
                            style={{ color: '#B45309' }}
                        >
                            Lihat →
                        </Link>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
