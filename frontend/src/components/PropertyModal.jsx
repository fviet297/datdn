import { useEffect, useRef, useState, useCallback } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { formatPrice } from './PropertyCard'

// Fix Vite broken marker paths
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

/* ─── Lightbox ────────────────────────────────────────────────── */
function Lightbox({ images, startIndex, onClose }) {
    const [current, setCurrent] = useState(startIndex)

    const prev = useCallback(() => setCurrent(i => (i - 1 + images.length) % images.length), [images.length])
    const next = useCallback(() => setCurrent(i => (i + 1) % images.length), [images.length])

    useEffect(() => {
        const onKey = e => {
            if (e.key === 'Escape') onClose()
            if (e.key === 'ArrowLeft') prev()
            if (e.key === 'ArrowRight') next()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [onClose, prev, next])

    return (
        <div
            onClick={e => { if (e.target === e.currentTarget) onClose() }}
            style={{
                position: 'fixed', inset: 0, zIndex: 9999,
                background: 'rgba(0,0,0,0.96)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            }}
        >
            {/* Close */}
            <button onClick={onClose} style={{
                position: 'absolute', top: 20, right: 24,
                background: 'none', border: '1px solid #333', color: '#aaa',
                cursor: 'pointer', padding: '6px 16px', fontSize: 14, zIndex: 10,
            }}>✕ Đóng</button>

            {/* Counter */}
            <div style={{ position: 'absolute', top: 24, left: '50%', transform: 'translateX(-50%)', fontSize: 12, color: '#666', letterSpacing: '0.1em' }}>
                {current + 1} / {images.length}
            </div>

            {/* Main image */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 0, maxWidth: '92vw', maxHeight: '80vh', width: '100%' }}>
                {/* Prev arrow */}
                {images.length > 1 && (
                    <button onClick={prev} style={{
                        position: 'absolute', left: -60, top: '50%', transform: 'translateY(-50%)',
                        background: 'rgba(201,168,76,0.12)', border: '1px solid var(--gold-dim)',
                        color: 'var(--gold)', cursor: 'pointer', width: 48, height: 48,
                        fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        zIndex: 2, transition: 'background 0.2s',
                    }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,168,76,0.25)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(201,168,76,0.12)'}
                    >‹</button>
                )}

                <img
                    key={current}
                    src={images[current]}
                    alt={`Ảnh ${current + 1}`}
                    style={{
                        maxWidth: '100%', maxHeight: '80vh', objectFit: 'contain',
                        display: 'block', margin: '0 auto',
                        boxShadow: '0 0 60px rgba(0,0,0,0.8)',
                        animation: 'fadeIn 0.2s ease-out',
                    }}
                />

                {/* Next arrow */}
                {images.length > 1 && (
                    <button onClick={next} style={{
                        position: 'absolute', right: -60, top: '50%', transform: 'translateY(-50%)',
                        background: 'rgba(201,168,76,0.12)', border: '1px solid var(--gold-dim)',
                        color: 'var(--gold)', cursor: 'pointer', width: 48, height: 48,
                        fontSize: 22, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        zIndex: 2, transition: 'background 0.2s',
                    }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,168,76,0.25)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(201,168,76,0.12)'}
                    >›</button>
                )}
            </div>

            {/* Thumbnail strip */}
            {images.length > 1 && (
                <div style={{ display: 'flex', gap: 6, marginTop: 20, maxWidth: '90vw', overflowX: 'auto', paddingBottom: 4 }}>
                    {images.map((img, i) => (
                        <div key={i} onClick={() => setCurrent(i)}
                            style={{
                                width: 72, height: 52, flexShrink: 0, overflow: 'hidden', cursor: 'pointer',
                                border: i === current ? '2px solid var(--gold)' : '2px solid transparent',
                                opacity: i === current ? 1 : 0.5,
                                transition: 'opacity 0.2s, border-color 0.2s',
                            }}>
                            <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    ))}
                </div>
            )}

            <style>{`@keyframes fadeIn { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: scale(1); } }`}</style>
        </div>
    )
}

/* ─── PropertyModal ───────────────────────────────────────────── */
export default function PropertyModal({ property, onClose, onContact }) {
    const mapRef = useRef(null)
    const mapInstanceRef = useRef(null)
    const [lightbox, setLightbox] = useState(null) // null | index
    const [activeImg, setActiveImg] = useState(0)

    useEffect(() => {
        if (!property || !mapRef.current) return
        if (mapInstanceRef.current) { mapInstanceRef.current.remove(); mapInstanceRef.current = null }

        const map = L.map(mapRef.current, {
            center: [property.location.lat, property.location.lng],
            zoom: 16, zoomControl: true, scrollWheelZoom: false,
        })
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 19,
        }).addTo(map)

        const goldIcon = L.divIcon({
            html: `<div style="width:36px;height:36px;background:var(--gold);display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 0 0 6px rgba(201,168,76,0.25);">🏠</div>`,
            iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -36], className: '',
        })
        L.marker([property.location.lat, property.location.lng], { icon: goldIcon })
            .addTo(map)
            .bindPopup(`<div style="font-family:'Inter',sans-serif"><strong style="color:#C9A84C">${property.title}</strong><br/><span style="font-size:12px">${formatPrice(property.price)}</span></div>`, { maxWidth: 240 })
            .openPopup()
        L.circle([property.location.lat, property.location.lng], { radius: 120, color: '#C9A84C', fillColor: '#C9A84C', fillOpacity: 0.07, weight: 1 }).addTo(map)

        mapInstanceRef.current = map
        return () => { if (mapInstanceRef.current) { mapInstanceRef.current.remove(); mapInstanceRef.current = null } }
    }, [property])

    useEffect(() => {
        const onKey = e => { if (e.key === 'Escape' && lightbox === null) onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [onClose, lightbox])

    if (!property) return null

    return (
        <>
            {/* Lightbox — rendered at root level above modal */}
            {lightbox !== null && (
                <Lightbox images={property.images} startIndex={lightbox} onClose={() => setLightbox(null)} />
            )}

            <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
                <div style={{
                    background: 'var(--black-soft)',
                    border: '1px solid #2A2A2A',
                    width: '100%',
                    maxWidth: 1200,
                    maxHeight: '96vh',
                    marginTop: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                }}>
                    {/* Header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 24px', borderBottom: '1px solid #222', background: 'var(--black)', flexShrink: 0 }}>
                        <span style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 600 }}>
                            Chi Tiết Bất Động Sản
                        </span>
                        <button onClick={onClose} style={{ background: 'none', border: '1px solid #333', color: 'var(--cream-dim)', cursor: 'pointer', padding: '4px 12px', fontSize: 13 }}>
                            ✕ Đóng
                        </button>
                    </div>

                    {/* Body: scrollable */}
                    <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', flex: 1 }}>
                        {/* Top: Image gallery left + Info right */}
                        <div style={{ display: 'flex', flex: 1, overflow: 'hidden', minHeight: 0 }}>

                            {/* Left: Main image + thumbnail strip — 55% */}
                            <div style={{ flex: '0 0 55%', display: 'flex', flexDirection: 'column', borderRight: '1px solid #1A1A1A', background: '#0A0A0A', overflow: 'hidden' }}>
                                {/* Main image */}
                                <div style={{ flex: 1, position: 'relative', overflow: 'hidden', cursor: 'zoom-in', minHeight: 0 }}
                                    onClick={() => setLightbox(activeImg)}>
                                    {property.images[activeImg] ? (
                                        <img
                                            src={property.images[activeImg]}
                                            alt={property.title}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease', display: 'block' }}
                                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
                                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                        />
                                    ) : (
                                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#333', fontSize: 40 }}>🏠</div>
                                    )}
                                    {/* Zoom hint */}
                                    <div style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(0,0,0,0.7)', color: 'var(--gold)', fontSize: 11, padding: '4px 10px', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 6 }}>
                                        🔍 Xem ảnh đầy đủ
                                    </div>
                                    {/* Image counter */}
                                    <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(0,0,0,0.65)', color: '#aaa', fontSize: 11, padding: '4px 10px', letterSpacing: '0.06em' }}>
                                        {activeImg + 1} / {property.images.length}
                                    </div>
                                </div>

                                {/* Thumbnails */}
                                {property.images.length > 1 && (
                                    <div style={{ display: 'flex', gap: 2, padding: '2px', background: '#080808', flexShrink: 0, overflowX: 'auto' }}>
                                        {property.images.map((img, i) => (
                                            <div key={i}
                                                onClick={() => setActiveImg(i)}
                                                style={{
                                                    width: 80, height: 58, flexShrink: 0, overflow: 'hidden', cursor: 'pointer',
                                                    border: i === activeImg ? '2px solid var(--gold)' : '2px solid transparent',
                                                    opacity: i === activeImg ? 1 : 0.55,
                                                    transition: 'opacity 0.2s, border-color 0.2s',
                                                }}>
                                                <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            </div>
                                        ))}
                                        {/* View all button */}
                                        <div onClick={() => setLightbox(activeImg)}
                                            style={{ width: 80, height: 58, flexShrink: 0, background: 'rgba(201,168,76,0.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', gap: 4, border: '2px solid transparent' }}>
                                            <span style={{ fontSize: 16 }}>⊞</span>
                                            <span style={{ fontSize: 9, color: 'var(--gold)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Tất cả</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Right: Info panel — 45% */}
                            <div style={{ flex: '0 0 45%', padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto' }}>
                                {property.status === 'hot' && <span className="badge-hot" style={{ display: 'inline-block', width: 'fit-content' }}>🔥 Đang Hot</span>}

                                <h2 className="font-display" style={{ fontSize: 22, fontWeight: 700, color: 'var(--cream)', margin: 0, lineHeight: 1.35 }}>
                                    {property.title}
                                </h2>

                                {/* Price block */}
                                <div style={{ padding: '14px 0', borderTop: '1px solid #222', borderBottom: '1px solid #222' }}>
                                    <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--gold)', fontFamily: 'var(--font-display)', lineHeight: 1 }}>
                                        {formatPrice(property.price)}
                                    </div>
                                    <div style={{ fontSize: 12, color: 'var(--cream-dim)', marginTop: 5 }}>
                                        ≈ {formatPrice(property.pricePerSqm)}/m²
                                    </div>
                                </div>

                                {/* Specs grid */}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                                    {[
                                        { label: 'Diện tích', value: `${property.area} m²` },
                                        { label: 'Mặt tiền', value: `${property.width}m` },
                                        { label: 'Chiều dài', value: `${property.length}m` },
                                        { label: 'Hướng', value: property.direction },
                                        { label: 'Pháp lý', value: property.legalStatus },
                                        { label: 'Phường/Xã', value: property.district },
                                    ].map(({ label, value }) => (
                                        <div key={label} style={{ background: '#141414', padding: '9px 12px' }}>
                                            <div style={{ fontSize: 9, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 3 }}>{label}</div>
                                            <div style={{ fontSize: 13, color: 'var(--cream)', fontWeight: 600 }}>{value}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Address */}
                                <div style={{ fontSize: 13, color: 'var(--cream-dim)', lineHeight: 1.7, display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                                    <span style={{ flexShrink: 0 }}>📍</span>
                                    <span>{property.address}</span>
                                </div>

                                {/* Features */}
                                <div>
                                    <div style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>Điểm nổi bật</div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                                        {property.features.map(f => (
                                            <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--cream-dim)', lineHeight: 1.5 }}>
                                                <span style={{ color: 'var(--gold)', fontSize: 9, flexShrink: 0, marginTop: 3 }}>◆</span> {f}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Description */}
                                <p style={{ fontSize: 13, color: 'var(--cream-dim)', lineHeight: 1.9, margin: 0, borderTop: '1px solid #1A1A1A', paddingTop: 12 }}>
                                    {property.description}
                                </p>

                                {/* CTA */}
                                <button className="btn-gold" style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}
                                    onClick={() => { onClose(); onContact(property) }}>
                                    📞 Liên Hệ Tư Vấn Ngay
                                </button>
                            </div>
                        </div>

                        {/* Bottom: Map full width */}
                        <div style={{ height: 240, flexShrink: 0, borderTop: '1px solid #1A1A1A', position: 'relative' }}>
                            <div style={{ position: 'absolute', top: 10, left: 12, zIndex: 500, background: 'rgba(10,10,10,0.85)', padding: '4px 12px', fontSize: 11, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                                📍 Vị Trí Lô Đất
                            </div>
                            <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
