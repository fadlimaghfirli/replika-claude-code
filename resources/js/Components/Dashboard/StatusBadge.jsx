// resources/js/Components/Dashboard/StatusBadge.jsx

const CONFIG = {
    draft:    { label: 'Draft',    bg: '#F3F4F6', color: '#6B7280' },
    pending:  { label: 'Pending',  bg: '#DBEAFE', color: '#1D4ED8' },
    revisi:   { label: 'Revisi',   bg: '#FEF3C7', color: '#B45309' },
    approved: { label: 'Approved', bg: '#D1FAE5', color: '#065F46' },
    rejected: { label: 'Rejected', bg: '#FEE2E2', color: '#991B1B' },
};

const JENIS_LABEL = {
    artikel_jurnal: 'Jurnal',
    buku:           'Buku',
    hki:            'HKI',
};

export function StatusBadge({ status }) {
    const cfg = CONFIG[status] ?? CONFIG.draft;
    return (
        <span
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium"
            style={{ backgroundColor: cfg.bg, color: cfg.color }}
        >
            <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: cfg.color }}
            />
            {cfg.label}
        </span>
    );
}

export function JenisBadge({ jenis }) {
    const label = JENIS_LABEL[jenis] ?? jenis;
    return (
        <span
            className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium"
            style={{
                backgroundColor: 'var(--accent-50)',
                color: 'var(--accent-700)',
            }}
        >
            {label}
        </span>
    );
}
