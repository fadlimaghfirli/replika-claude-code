// resources/js/Layouts/AuthenticatedLayout.jsx
import { useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import TopHeader from '@/Components/Shell/TopHeader';
import Sidebar from '@/Components/Shell/Sidebar';
import ThemeCustomizer from '@/Components/Shell/ThemeCustomizer';
import { useTheme } from '@/Hooks/useTheme';

export default function AuthenticatedLayout({ children, rightSidebar = null }) {
    const { auth } = usePage().props;
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [customizerOpen, setCustomizerOpen] = useState(false);
    const { theme, accent, font, fontSize } = useTheme();

    return (
        <div
            className="h-screen overflow-hidden flex flex-col"
            style={{ backgroundColor: 'var(--bg-canvas)' }}
            data-theme={theme}
            data-accent={accent}
        >
            {/* Top Header — full width, fixed */}
            <TopHeader
                user={auth.user}
                onToggleSidebar={() => setSidebarOpen(v => !v)}
                onOpenCustomizer={() => setCustomizerOpen(true)}
            />

            {/* Body row */}
            <div className="flex flex-1 overflow-hidden">

                {/* Left Sidebar */}
                <Sidebar
                    user={auth.user}
                    open={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                {/* Main Content Sheet */}
                <main className="flex-1 overflow-hidden p-3 flex gap-3">
                    <div
                        className="flex-1 overflow-y-auto rounded-3xl sheet-enter scrollbar-thin"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
                        }}
                    >
                        {children}
                    </div>

                    {/* Optional Right Sidebar */}
                    {rightSidebar && (
                        <aside
                            className="w-72 flex-shrink-0 flex flex-col gap-3"
                        >
                            {rightSidebar}
                        </aside>
                    )}
                </main>
            </div>

            {/* Theme Customizer Slide-Over */}
            <ThemeCustomizer
                open={customizerOpen}
                onClose={() => setCustomizerOpen(false)}
            />
        </div>
    );
}
