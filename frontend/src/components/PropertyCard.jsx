import Icon from './Icon'

function formatPrice(price) {
    if (price >= 1e9) return `${(price / 1e9).toFixed(price % 1e9 === 0 ? 0 : 1)} tỷ`
    if (price >= 1e6) return `${(price / 1e6).toFixed(0)} triệu`
    return price.toLocaleString('vi-VN') + 'đ'
}

export default function PropertyCard({ property, onClick }) {
    const { title, district, address, price, area, images, status, features } = property

    return (
        <article
            className="property-card reveal"
            onClick={() => onClick(property)}
            role="button"
            tabIndex={0}
            aria-label={`Xem chi tiết: ${title}`}
            onKeyDown={e => e.key === 'Enter' && onClick(property)}
            style={{ cursor: 'pointer' }}
        >
            {/* Image */}
            <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                <img
                    src={images[0]}
                    alt={title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', display: 'block' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                    loading="lazy"
                />
                {/* Gradient overlay */}
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, background: 'linear-gradient(to top, rgba(10,10,10,0.9), transparent)' }} />

                {/* Status badge */}
                <div style={{ position: 'absolute', top: 12, left: 12 }}>
                    {status === 'hot'
                        ? <span className="badge-hot" style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                            <Icon name="fire" size={12} color="currentColor" strokeWidth={2} /> Hot
                        </span>
                        : <span className="badge-available">Còn bán</span>
                    }
                </div>

                {/* Price badge */}
                <div style={{ position: 'absolute', top: 12, right: 12 }}>
                    <span className="price-badge">{formatPrice(price)}</span>
                </div>

                {/* District chip */}
                <div style={{ position: 'absolute', bottom: 12, left: 12, fontSize: 11, color: 'var(--gold)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 600 }}>
                    {district}
                </div>
            </div>

            {/* Body */}
            <div style={{ padding: '16px 20px' }}>
                <h3 className="font-display" style={{ fontSize: 18, fontWeight: 700, color: 'var(--cream)', lineHeight: 1.3, margin: 0, marginBottom: 8 }}>
                    {title}
                </h3>
                <p style={{ fontSize: 12, color: 'var(--cream-dim)', margin: 0, marginBottom: 14, lineHeight: 1.5, display: 'flex', alignItems: 'flex-start', gap: 5 }}>
                    <Icon name="mapPin" size={12} color="var(--gold)" style={{ flexShrink: 0, marginTop: 1 }} />
                    <span>{address.length > 60 ? address.slice(0, 60) + '...' : address}</span>
                </p>

                {/* Specs */}
                <div style={{ display: 'flex', gap: 20, marginBottom: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                        <Icon name="grid" size={13} color="var(--gold)" />
                        <span style={{ color: 'var(--cream)' }}>{area} m²</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                        <Icon name="priceTag" size={13} color="var(--gold)" />
                        <span style={{ color: 'var(--cream)' }}>{formatPrice(property.pricePerSqm)}/m²</span>
                    </div>
                </div>

                {/* Features */}
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {features.slice(0, 2).map(f => (
                        <span key={f} style={{ fontSize: 11, background: '#222', color: 'var(--cream-dim)', padding: '3px 8px', letterSpacing: '0.04em' }}>
                            {f}
                        </span>
                    ))}
                </div>

                {/* CTA */}
                <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid #222', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12, color: 'var(--cream-dim)' }}>Xem chi tiết & bản đồ</span>
                    <Icon name="arrow" size={18} color="var(--gold)" />
                </div>
            </div>
        </article>
    )
}

export { formatPrice }
