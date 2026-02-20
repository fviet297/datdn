import { useEffect, useRef } from 'react'

export default function Hero({ onCTA }) {
    const tickerRef = useRef(null)

    useEffect(() => {
        // Ticker animation
        if (!tickerRef.current) return
        const el = tickerRef.current
        let x = 0
        const speed = 0.5
        const tick = () => {
            x -= speed
            if (x <= -el.scrollWidth / 2) x = 0
            el.style.transform = `translateX(${x}px)`
            requestAnimationFrame(tick)
        }
        const id = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(id)
    }, [])

    return (
        <section
            id="hero"
            className="relative grain-overlay"
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                overflow: 'hidden',
                paddingTop: 64,
            }}
        >
            {/* Background image */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'url(https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?w=1600&q=80)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'brightness(0.18)',
                    zIndex: 0,
                }}
            />

            {/* Diagonal gold accent line */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    right: '18%',
                    width: 1,
                    height: '100%',
                    background: 'linear-gradient(to bottom, transparent, var(--gold-dim), transparent)',
                    zIndex: 1,
                    opacity: 0.5,
                }}
            />

            {/* Content */}
            <div className="relative max-w-7xl mx-auto px-6 py-20" style={{ zIndex: 2 }}>
                {/* Eyebrow */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                    <div style={{ width: 40, height: 1, background: 'var(--gold)' }} />
                    <span style={{ color: 'var(--gold)', fontSize: 12, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                        Bất Động Sản Đà Nẵng • 2026
                    </span>
                </div>

                {/* Main title */}
                <h1 className="hero-title" style={{ maxWidth: 900 }}>
                    ĐẤT<br />
                    <span style={{ color: 'var(--gold)', position: 'relative' }}>
                        ĐÀ NẴNG
                    </span>
                </h1>

                {/* Subtext */}
                <p style={{
                    marginTop: 32,
                    marginBottom: 48,
                    fontSize: 18,
                    color: 'var(--cream-dim)',
                    maxWidth: 520,
                    lineHeight: 1.8,
                    fontWeight: 300,
                }}>
                    Cơ hội vàng sở hữu đất nền tại thành phố đáng sống nhất Việt Nam.
                    Vị trí chiến lược — Pháp lý minh bạch — Giá trị tăng trưởng bền vững.
                </p>

                {/* Stats row */}
                <div style={{ display: 'flex', gap: 48, marginBottom: 48, flexWrap: 'wrap' }}>
                    {[
                        { value: '20+', label: 'Lô đất chọn lọc' },
                        { value: '94', label: 'Phường / Xã' },
                        { value: '100%', label: 'Sổ đỏ chính chủ' },
                    ].map(stat => (
                        <div key={stat.label}>
                            <div className="font-display" style={{ fontSize: 36, fontWeight: 900, color: 'var(--gold)', lineHeight: 1 }}>
                                {stat.value}
                            </div>
                            <div style={{ fontSize: 12, color: 'var(--cream-dim)', letterSpacing: '0.08em', marginTop: 4, textTransform: 'uppercase' }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA buttons */}
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    <a href="#properties" className="btn-gold" style={{ textDecoration: 'none' }}>
                        Xem Dự Án
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12,5 19,12 12,19" />
                        </svg>
                    </a>
                    <button className="btn-outline" onClick={onCTA}>
                        Tư Vấn Miễn Phí
                    </button>
                </div>
            </div>

            {/* Scroll indicator */}
            <div style={{
                position: 'absolute',
                bottom: 40,
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                zIndex: 2,
                opacity: 0.5,
            }}>
                <span style={{ fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--cream-dim)' }}>Scroll</span>
                <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--gold), transparent)', animation: 'scrollPulse 1.5s ease-in-out infinite' }} />
            </div>

            {/* Ticker */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, overflow: 'hidden', borderTop: '1px solid #222', background: 'rgba(10,10,10,0.8)', height: 38, display: 'flex', alignItems: 'center', zIndex: 3 }}>
                <div ref={tickerRef} style={{ display: 'flex', gap: 60, whiteSpace: 'nowrap', fontSize: 11, color: 'var(--gold-dim)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {Array(4).fill(
                        '• Đất Đà Nẵng 2026 • Sổ Đỏ Chính Chủ • Ngũ Hành Sơn • Sơn Trà • Mỹ Khê • Hải Châu • Cẩm Lệ • Liên Chiểu • Hòa Vang • Bất Động Sản Đà Nẵng'
                    ).join(' ')}
                </div>
            </div>

            <style>{`
        @keyframes scrollPulse {
          0%,100% { opacity: 0.3; transform: scaleY(0.8); }
          50% { opacity: 1; transform: scaleY(1); }
        }
      `}</style>
        </section>
    )
}
