// resources/js/Components/Shell/Sidebar.jsx
import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard, FileText, Users, Database,
    Settings, BarChart2, MoreHorizontal, PanelLeft,
    ChevronRight
} from 'lucide-react';

// Menu per role
const MENU_MAHASISWA = [
    { key: 'dashboard',  label: 'Dashboard',  href: '/dashboard',   icon: LayoutDashboard },
    { key: 'publikasi',  label: 'Publikasi',   href: '/publikasi',   icon: FileText },
];

const MENU_DOSEN = [
    { key: 'dashboard',  label: 'Dashboard',  href: '/dashboard',   icon: LayoutDashboard },
    { key: 'publikasi',  label: 'Publikasi',   href: '/publikasi',   icon: FileText },
];

const MENU_ADMIN = [
    { key: 'dashboard',   label: 'Dashboard',    href: '/dashboard',    icon: LayoutDashboard },
    { key: 'publikasi',   label: 'Publikasi',    href: '/publikasi',    icon: FileText },
    { key: 'pengguna',    label: 'Pengguna',     href: '/admin/pengguna', icon: Users },
    { key: 'data-master', label: 'Data Master',  href: '/admin/master', icon: Database },
    { key: 'pengaturan',  label: 'Pengaturan',   href: '/admin/pengaturan', icon: Settings },
    { key: 'laporan',     label: 'Laporan',      href: '/admin/laporan', icon: BarChart2 },
];

function getMenu(role) {
    if (role === 'admin')     return MENU_ADMIN;
    if (role === 'dosen')     return MENU_DOSEN;
    return MENU_MAHASISWA;
}

function getInitials(name = '') {
    return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

export default function Sidebar({ user, open }) {
    const { url } = usePage();
    const menu = getMenu(user?.role);

    // Sidebar: 240px wide saat open, 0 saat collapsed (mobile)
    return (
        <aside
            className="flex flex-col flex-shrink-0 overflow-hidden transition-all duration-300"
            style={{
                width: open ? 'var(--sidebar-width)' : '0px',
                backgroundColor: 'var(--bg-canvas)',
            }}
        >
            <div
                className="flex flex-col h-full overflow-hidden"
                style={{ width: 'var(--sidebar-width)' }}
            >
                {/* Top controls */}
                <div className="flex items-center justify-between px-3 pt-1 pb-2">
                    <button className="p-1.5 rounded-lg hover:bg-black/5 transition-colors">
                        <PanelLeft size={16} style={{ color: 'var(--text-muted)' }} />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-black/5 transition-colors">
                        <MoreHorizontal size={16} style={{ color: 'var(--text-muted)' }} />
                    </button>
                </div>

                {/* Avatar + sapaan */}
                <div className="px-4 pb-4">
                    <div className="flex items-center gap-3">
                        <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0"
                            style={{
                                backgroundColor: 'var(--accent-100)',
                                color: 'var(--accent-700)',
                            }}
                        >
                            {user?.avatar
                                ? <img src={`/storage/${user.avatar}`} alt="" className="w-full h-full rounded-full object-cover" />
                                : getInitials(user?.name)
                            }
                        </div>
                        <div className="min-w-0">
                            <div className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                                Hello {user?.name?.split(' ')[0]}
                            </div>
                            <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                                {user?.email}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="mx-3 mb-3" style={{ height: 1, backgroundColor: 'var(--border-subtle)' }} />

                {/* Navigation Grid 2-column */}
                <nav className="flex-1 overflow-y-auto scrollbar-thin px-3">
                    <div
                        className="grid grid-cols-2 gap-1"
                        style={{
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 16,
                            padding: 4,
                            backgroundColor: 'var(--bg-surface)',
                        }}
                    >
                        {menu.map(item => {
                            const Icon = item.icon;
                            const isActive = url.startsWith(item.href);

                            return (
                                <Link
                                    key={item.key}
                                    href={item.href}
                                    className="flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all duration-150 no-underline relative"
                                    style={isActive ? {
                                        backgroundColor: 'var(--bg-surface)',
                                        color: 'var(--accent-600)',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
                                        transform: 'translateY(-1px)',
                                        zIndex: 1,
                                    } : {
                                        color: 'var(--text-secondary)',
                                    }}
                                >
                                    <Icon
                                        size={20}
                                        strokeWidth={isActive ? 2.5 : 1.8}
                                        style={{ color: isActive ? 'var(--accent-600)' : 'var(--text-secondary)' }}
                                    />
                                    <span className="text-xs font-medium text-center leading-tight">
                                        {item.label}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </nav>

                {/* Bottom spacer */}
                <div className="h-4" />
            </div>
        </aside>
    );
}
