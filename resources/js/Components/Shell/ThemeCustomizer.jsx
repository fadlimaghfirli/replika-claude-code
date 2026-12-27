// resources/js/Components/Shell/ThemeCustomizer.jsx
import { X, Monitor, Glasses, Moon, Sun, Check } from 'lucide-react';
import { useTheme } from '@/Hooks/useTheme';

const THEMES = [
    { key: 'default', label: 'Default',   icon: Monitor },
    { key: 'glass',   label: 'Glass',     icon: Sun },
    { key: 'dark',    label: 'Dark',      icon: Moon },
    { key: 'contrast',label: 'Contrast',  icon: Glasses },
];

const ACCENTS = [
    { key: 'indigo',  label: 'Indigo',  color: '#6366F1' },
    { key: 'blue',    label: 'Biru',    color: '#3B82F6' },
    { key: 'violet',  label: 'Violet',  color: '#8B5CF6' },
    { key: 'emerald', label: 'Hijau',   color: '#10B981' },
    { key: 'rose',    label: 'Merah',   color: '#F43F5E' },
];

const FONTS = [
    { key: 'Poppins',               label: 'Poppins' },
    { key: 'Nunito',                label: 'Nunito' },
    { key: 'Inter',                 label: 'Inter' },
    { key: "'Plus Jakarta Sans'",   label: 'Plus Jakarta Sans' },
];

const FONT_SIZES = [
    { key: '13px', label: 'Kecil' },
    { key: '14px', label: 'Normal' },
    { key: '15px', label: 'Besar' },
    { key: '16px', label: 'Sangat Besar' },
];

export default function ThemeCustomizer({ open, onClose }) {
    const { theme, accent, font, fontSize, setTheme, setAccent, setFont, setFontSize } = useTheme();

    return (
        <>
            {/* Backdrop */}
            {open && (
                <div
                    className="fixed inset-0 z-40"
                    style={{ backgroundColor: 'rgba(0,0,0,0.25)' }}
                    onClick={onClose}
                />
            )}

            {/* Drawer */}
            <aside
                className="fixed top-0 right-0 h-full z-50 flex flex-col overflow-hidden transition-transform duration-300"
                style={{
                    width: 320,
                    backgroundColor: 'var(--bg-surface)',
                    boxShadow: '-4px 0 24px rgba(0,0,0,0.12)',
                    transform: open ? 'translateX(0)' : 'translateX(100%)',
                }}
            >
                {/* Header */}
                <div
                    className="flex items-center justify-between px-5 py-4 border-b flex-shrink-0"
                    style={{ borderColor: 'var(--border-default)' }}
                >
                    <div>
                        <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                            Tampilan & Aksesibilitas
                        </div>
                        <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                            Sesuaikan tampilan sesuai preferensi
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl hover:bg-black/5 transition-colors"
                    >
                        <X size={16} style={{ color: 'var(--text-secondary)' }} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto scrollbar-thin px-5 py-4 space-y-6">

                    {/* Gaya Tampilan */}
                    <section>
                        <Label>Gaya Tampilan</Label>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                            {THEMES.map(t => {
                                const Icon = t.icon;
                                const active = theme === t.key;
                                return (
                                    <button
                                        key={t.key}
                                        onClick={() => setTheme(t.key)}
                                        className="flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all text-sm font-medium"
                                        style={{
                                            borderColor: active ? 'var(--accent-500)' : 'var(--border-default)',
                                            backgroundColor: active ? 'var(--accent-50)' : 'transparent',
                                            color: active ? 'var(--accent-600)' : 'var(--text-secondary)',
                                        }}
                                    >
                                        <Icon size={18} />
                                        {t.label}
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    {/* Warna Aksen */}
                    <section>
                        <Label>Warna Aksen</Label>
                        <div className="flex gap-2 mt-2 flex-wrap">
                            {ACCENTS.map(a => (
                                <button
                                    key={a.key}
                                    onClick={() => setAccent(a.key)}
                                    title={a.label}
                                    className="w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110 relative"
                                    style={{ backgroundColor: a.color }}
                                >
                                    {accent === a.key && (
                                        <Check size={14} color="white" strokeWidth={3} />
                                    )}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Font */}
                    <section>
                        <Label>Jenis Font</Label>
                        <div className="space-y-1 mt-2">
                            {FONTS.map(f => (
                                <button
                                    key={f.key}
                                    onClick={() => setFont(f.key)}
                                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl border transition-all text-sm"
                                    style={{
                                        fontFamily: f.key,
                                        borderColor: font === f.key ? 'var(--accent-500)' : 'var(--border-default)',
                                        backgroundColor: font === f.key ? 'var(--accent-50)' : 'transparent',
                                        color: font === f.key ? 'var(--accent-600)' : 'var(--text-secondary)',
                                    }}
                                >
                                    <span>{f.label}</span>
                                    {font === f.key && <Check size={14} />}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Ukuran Font */}
                    <section>
                        <Label>Ukuran Teks</Label>
                        <div className="grid grid-cols-4 gap-1.5 mt-2">
                            {FONT_SIZES.map(s => (
                                <button
                                    key={s.key}
                                    onClick={() => setFontSize(s.key)}
                                    className="py-2 rounded-xl border text-xs font-medium transition-all"
                                    style={{
                                        borderColor: fontSize === s.key ? 'var(--accent-500)' : 'var(--border-default)',
                                        backgroundColor: fontSize === s.key ? 'var(--accent-50)' : 'transparent',
                                        color: fontSize === s.key ? 'var(--accent-600)' : 'var(--text-secondary)',
                                    }}
                                >
                                    {s.label}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Aksesibilitas */}
                    <section>
                        <Label>Aksesibilitas</Label>
                        <div className="mt-2 space-y-2">
                            <ToggleRow label="Kurangi animasi" storageKey="reduceMotion" />
                            <ToggleRow label="Tingkatkan kontras teks" storageKey="highContrast" />
                        </div>
                    </section>
                </div>

                {/* Footer reset */}
                <div
                    className="px-5 py-3 border-t flex-shrink-0"
                    style={{ borderColor: 'var(--border-default)' }}
                >
                    <button
                        onClick={() => { setTheme('default'); setAccent('indigo'); setFont('Poppins'); setFontSize('14px'); }}
                        className="w-full py-2 rounded-xl text-sm font-medium transition-colors hover:bg-black/5"
                        style={{ color: 'var(--text-secondary)' }}
                    >
                        Reset ke Default
                    </button>
                </div>
            </aside>
        </>
    );
}

function Label({ children }) {
    return (
        <div className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            {children}
        </div>
    );
}

function ToggleRow({ label, storageKey }) {
    const stored = localStorage.getItem(storageKey) === 'true';
    const [on, setOn] = import('react').then ? false : stored;

    // Simple toggle — sync to localStorage + html attr
    const toggle = () => {
        const next = !on;
        localStorage.setItem(storageKey, next);
        document.documentElement.setAttribute(`data-${storageKey}`, next ? 'true' : 'false');
    };

    return (
        <div className="flex items-center justify-between py-1">
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{label}</span>
            <button
                onClick={toggle}
                className="relative w-10 h-6 rounded-full transition-colors"
                style={{ backgroundColor: on ? 'var(--accent-500)' : 'var(--border-default)' }}
            >
                <span
                    className="absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform"
                    style={{ left: on ? 22 : 4 }}
                />
            </button>
        </div>
    );
}
