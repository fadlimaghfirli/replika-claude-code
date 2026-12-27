// resources/js/Components/Shell/TopHeader.jsx
import { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import {
    PanelLeft, Search, Bell, Palette,
    BookOpen, Command
} from 'lucide-react';

function DigitalClock() {
    const [now, setNow] = useState(new Date());

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    const days   = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
    const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des'];

    const dateStr = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
    const timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    return (
        <div className="text-right leading-tight select-none">
            <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{dateStr}</div>
            <div className="text-sm font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                {timeStr}
            </div>
        </div>
    );
}

export default function TopHeader({ user, onToggleSidebar, onOpenCustomizer }) {
    const [searchOpen, setSearchOpen] = useState(false);

    // Ctrl+K global shortcut
    useEffect(() => {
        const handler = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                setSearchOpen(true);
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, []);

    return (
        <>
            <header
                className="h-14 flex items-center px-4 gap-4 flex-shrink-0 z-30"
                style={{ backgroundColor: 'var(--bg-canvas)' }}
            >
                {/* Left: Toggle + Logo */}
                <div className="flex items-center gap-3">
                    <button
                        onClick={onToggleSidebar}
                        className="p-2 rounded-xl transition-colors hover:bg-black/5"
                        title="Toggle sidebar"
                    >
                        <PanelLeft size={18} style={{ color: 'var(--text-secondary)' }} />
                    </button>

                    <Link href="/dashboard" className="flex items-center gap-2 no-underline">
                        <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: 'var(--accent-600)' }}
                        >
                            <BookOpen size={16} color="white" />
                        </div>
                        <span
                            className="text-base font-bold tracking-tight"
                            style={{ color: 'var(--text-primary)' }}
                        >
                            REPLIKA
                        </span>
                    </Link>
                </div>

                {/* Center-left: Nav links */}
                <nav className="hidden md:flex items-center gap-1 ml-4">
                    {[
                        { label: 'Beranda', href: '/dashboard' },
                        { label: 'Tentang', href: '/tentang' },
                        { label: 'Panduan', href: '/panduan' },
                    ].map(item => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="px-3 py-1.5 rounded-lg text-sm transition-colors hover:bg-black/5"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Center: Search bar capsule */}
                <button
                    onClick={() => setSearchOpen(true)}
                    className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all hover:shadow-sm"
                    style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-muted)',
                        border: '1px solid var(--border-default)',
                        minWidth: 220,
                    }}
                >
                    <Search size={14} />
                    <span className="flex-1 text-left">Cari publikasi ilmiah...</span>
                    <kbd
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{
                            backgroundColor: 'var(--bg-canvas)',
                            color: 'var(--text-muted)',
                            border: '1px solid var(--border-default)',
                        }}
                    >
                        Ctrl K
                    </kbd>
                </button>

                <div className="flex-1" />

                {/* Right: Clock, Customizer, Bell */}
                <div className="flex items-center gap-3">
                    <DigitalClock />

                    <button
                        onClick={onOpenCustomizer}
                        className="p-2 rounded-xl transition-colors hover:bg-black/5 relative"
                        title="Tampilan & Aksesibilitas"
                    >
                        <Palette size={18} style={{ color: 'var(--text-secondary)' }} />
                    </button>

                    <button
                        className="p-2 rounded-xl transition-colors hover:bg-black/5 relative"
                        title="Notifikasi"
                    >
                        <Bell size={18} style={{ color: 'var(--text-secondary)' }} />
                        {/* Dot notifikasi */}
                        <span
                            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                            style={{ backgroundColor: 'var(--accent-500)' }}
                        />
                    </button>
                </div>
            </header>

            {/* Search Modal */}
            {searchOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-start justify-center pt-24"
                    style={{ backgroundColor: 'rgba(0,0,0,0.4)' }}
                    onClick={() => setSearchOpen(false)}
                >
                    <div
                        className="w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden sheet-enter"
                        style={{ backgroundColor: 'var(--bg-surface)' }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'var(--border-default)' }}>
                            <Search size={18} style={{ color: 'var(--text-muted)' }} />
                            <input
                                autoFocus
                                type="text"
                                placeholder="Cari publikasi, penulis, atau kata kunci..."
                                className="flex-1 bg-transparent outline-none text-sm"
                                style={{ color: 'var(--text-primary)' }}
                            />
                            <kbd
                                className="text-xs px-1.5 py-0.5 rounded cursor-pointer"
                                style={{
                                    backgroundColor: 'var(--bg-canvas)',
                                    color: 'var(--text-muted)',
                                    border: '1px solid var(--border-default)',
                                }}
                                onClick={() => setSearchOpen(false)}
                            >
                                Esc
                            </kbd>
                        </div>
                        <div className="p-4 text-sm" style={{ color: 'var(--text-muted)' }}>
                            Ketik untuk mencari publikasi ilmiah...
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
