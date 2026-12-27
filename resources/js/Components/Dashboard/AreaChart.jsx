// resources/js/Components/Dashboard/AreaChart.jsx
// Chart sederhana pakai SVG murni — tidak butuh library tambahan

const MONTHS = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Ags','Sep','Okt','Nov','Des'];

export default function AreaChart({ data = [], height = 200 }) {
    // data: [{ bulan: 1, total: 23 }, ...]
    const values  = data.map(d => d.total);
    const maxVal  = Math.max(...values, 1);
    const W       = 100; // viewBox units (percentage-like)
    const H       = height;
    const padL    = 0;
    const padR    = 0;
    const padT    = 10;
    const padB    = 24; // ruang label bulan

    const points = values.map((v, i) => {
        const x = padL + (i / (values.length - 1)) * (W - padL - padR);
        const y = padT + (1 - v / maxVal) * (H - padT - padB);
        return [x, y];
    });

    // Smooth polyline via cubic bezier
    const pathD = points.reduce((acc, [x, y], i) => {
        if (i === 0) return `M ${x} ${y}`;
        const [px, py] = points[i - 1];
        const cx1 = px + (x - px) / 3;
        const cx2 = x  - (x - px) / 3;
        return `${acc} C ${cx1} ${py}, ${cx2} ${y}, ${x} ${y}`;
    }, '');

    // Area fill: pathD + down + left + close
    const lastPt  = points[points.length - 1];
    const firstPt = points[0];
    const areaD   = `${pathD} L ${lastPt[0]} ${H - padB} L ${firstPt[0]} ${H - padB} Z`;

    // Y-axis grid lines (4 levels)
    const gridLines = [0, 0.25, 0.5, 0.75, 1].map(r => ({
        y:     padT + (1 - r) * (H - padT - padB),
        label: Math.round(maxVal * r),
    }));

    return (
        <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="w-full"
            style={{ height }}
        >
            <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%"   stopColor="var(--accent-500)" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="var(--accent-500)" stopOpacity="0.01" />
                </linearGradient>
            </defs>

            {/* Grid lines */}
            {gridLines.map(({ y }) => (
                <line
                    key={y}
                    x1={padL} y1={y} x2={W - padR} y2={y}
                    stroke="var(--border-subtle)"
                    strokeWidth="0.4"
                />
            ))}

            {/* Area */}
            <path d={areaD} fill="url(#areaGrad)" />

            {/* Line */}
            <path
                d={pathD}
                fill="none"
                stroke="var(--accent-500)"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            {/* Data points */}
            {points.map(([x, y], i) => (
                <circle
                    key={i}
                    cx={x} cy={y} r="1.2"
                    fill="var(--accent-500)"
                />
            ))}

            {/* Month labels — hanya Jan, Apr, Jul, Okt, Des */}
            {points.map(([x], i) => {
                if (![0, 3, 6, 9, 11].includes(i)) return null;
                return (
                    <text
                        key={i}
                        x={x}
                        y={H - 2}
                        textAnchor="middle"
                        fontSize="4"
                        fill="var(--text-muted)"
                    >
                        {MONTHS[i]}
                    </text>
                );
            })}
        </svg>
    );
}
