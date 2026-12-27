// resources/js/Components/Dashboard/StatCard.jsx

const TREND_COLOR = {
    up:      'var(--status-approved)',
    down:    'var(--status-rejected)',
    neutral: 'var(--text-muted)',
};

/**
 * @param {string}  label
 * @param {number}  value
 * @param {string}  [subtext]       — teks kecil di bawah value
 * @param {string}  [trend]         — 'up' | 'down' | 'neutral'
 * @param {string}  [trendLabel]    — misal "+14% bulan ini"
 * @param {string}  [iconBg]        — warna bg ikon (css var atau hex)
 * @param {React.ReactNode} [icon]
 */
export default function StatCard({ label, value, subtext, trend = 'neutral', trendLabel, iconBg, icon }) {
    return (
        <div
            className="flex items-start justify-between p-5 rounded-2xl"
            style={{ border: '1px solid var(--border-subtle)' }}
        >
            <div className="flex flex-col gap-1">
                <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{label}</span>
                <span className="text-3xl font-bold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    {typeof value === 'number' ? value.toLocaleString('id-ID') : value}
                </span>
                {trendLabel && (
                    <span className="text-xs font-medium" style={{ color: TREND_COLOR[trend] }}>
                        {trendLabel}
                    </span>
                )}
                {subtext && !trendLabel && (
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{subtext}</span>
                )}
            </div>

            {icon && (
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: iconBg ?? 'var(--accent-100)' }}
                >
                    {icon}
                </div>
            )}
        </div>
    );
}
