// resources/js/Pages/Auth/Login.jsx
import { useEffect, useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import { BookOpen, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useTheme } from '@/Hooks/useTheme';

export default function Login({ status, canResetPassword }) {
    useTheme(); // apply saved theme on login page too
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => () => reset('password'), []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <>
            <Head title="Masuk — REPLIKA" />

            <div
                className="min-h-screen flex items-center justify-center p-4"
                style={{ backgroundColor: 'var(--bg-canvas)' }}
            >
                <div
                    className="w-full max-w-sm rounded-3xl p-8 shadow-sm sheet-enter"
                    style={{ backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border-subtle)' }}
                >
                    {/* Logo */}
                    <div className="flex flex-col items-center mb-8">
                        <div
                            className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
                            style={{ backgroundColor: 'var(--accent-600)' }}
                        >
                            <BookOpen size={22} color="white" />
                        </div>
                        <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                            REPLIKA
                        </h1>
                        <p className="text-sm mt-1 text-center" style={{ color: 'var(--text-muted)' }}>
                            Repositori Publikasi Ilmiah Mahasiswa
                        </p>
                    </div>

                    {/* Status message */}
                    {status && (
                        <div
                            className="mb-4 px-4 py-3 rounded-xl text-sm flex items-center gap-2"
                            style={{ backgroundColor: 'var(--accent-50)', color: 'var(--accent-700)' }}
                        >
                            <AlertCircle size={15} />
                            {status}
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                                Email
                            </label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                autoComplete="username"
                                autoFocus
                                className="w-full px-3.5 py-2.5 rounded-xl text-sm outline-none transition-shadow"
                                style={{
                                    border: `1px solid ${errors.email ? 'var(--status-rejected)' : 'var(--border-default)'}`,
                                    backgroundColor: 'var(--bg-canvas)',
                                    color: 'var(--text-primary)',
                                }}
                                placeholder="email@student.ac.id"
                            />
                            {errors.email && (
                                <p className="text-xs mt-1" style={{ color: 'var(--status-rejected)' }}>{errors.email}</p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                                    Password
                                </label>
                                {canResetPassword && (
                                    <Link
                                        href={route('password.request')}
                                        className="text-xs no-underline hover:underline"
                                        style={{ color: 'var(--accent-600)' }}
                                    >
                                        Lupa password?
                                    </Link>
                                )}
                            </div>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={data.password}
                                    onChange={e => setData('password', e.target.value)}
                                    autoComplete="current-password"
                                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl text-sm outline-none transition-shadow"
                                    style={{
                                        border: `1px solid ${errors.password ? 'var(--status-rejected)' : 'var(--border-default)'}`,
                                        backgroundColor: 'var(--bg-canvas)',
                                        color: 'var(--text-primary)',
                                    }}
                                    placeholder="••••••••"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(v => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-xs mt-1" style={{ color: 'var(--status-rejected)' }}>{errors.password}</p>
                            )}
                        </div>

                        {/* Remember */}
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={e => setData('remember', e.target.checked)}
                                className="rounded"
                                style={{ accentColor: 'var(--accent-500)' }}
                            />
                            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                Ingat saya
                            </span>
                        </label>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-2.5 rounded-xl text-sm font-semibold transition-opacity"
                            style={{
                                backgroundColor: 'var(--accent-600)',
                                color: 'white',
                                opacity: processing ? 0.7 : 1,
                            }}
                        >
                            {processing ? 'Memproses...' : 'Masuk'}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}
