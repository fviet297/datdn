export default function AdminStats({ properties }) {
    const total = properties.length
    const hot = properties.filter(p => p.status === 'hot').length
    const available = properties.filter(p => p.status === 'available').length
    const totalValue = properties.reduce((s, p) => s + p.price, 0)

    const fmt = v => v >= 1e9 ? `${(v / 1e9).toFixed(1)} tỷ` : `${(v / 1e6).toFixed(0)} tr`

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 1, marginBottom: 24 }}>
            {[
                { label: 'Tổng BĐS', value: total, icon: '🏠', color: 'var(--gold)' },
                { label: 'Đang Hot', value: hot, icon: '🔥', color: '#CC2200' },
                { label: 'Còn Bán', value: available, icon: '✅', color: '#2ecc71' },
                { label: 'Tổng Giá Trị', value: fmt(totalValue), icon: '💰', color: 'var(--gold)' },
            ].map(({ label, value, icon, color }) => (
                <div key={label} style={{ background: 'var(--black-card)', border: '1px solid #2A2A2A', padding: '20px 24px', borderLeft: `3px solid ${color}` }}>
                    <div style={{ fontSize: 28, marginBottom: 6 }}>{icon}</div>
                    <div style={{ fontSize: 28, fontWeight: 900, color, fontFamily: 'var(--font-display)', lineHeight: 1 }}>{value}</div>
                    <div style={{ fontSize: 11, color: 'var(--cream-dim)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>{label}</div>
                </div>
            ))}
        </div>
    )
}
