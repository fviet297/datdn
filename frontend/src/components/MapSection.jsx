import { useEffect, useRef } from 'react'
import L from 'leaflet'

// Fix Vite broken icon paths
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

function formatPrice(price) {
    if (price >= 1e9) return `${(price / 1e9).toFixed(price % 1e9 === 0 ? 0 : 1)} tỷ`
    if (price >= 1e6) return `${(price / 1e6).toFixed(0)} triệu`
    return price.toLocaleString('vi-VN') + 'đ'
}

// Gold pin icon factory
function createPinIcon(status) {
    const color = status === 'hot' ? '#CC2200' : status === 'sold' ? '#555' : '#C9A84C'
    const pulse = status === 'hot'
        ? `box-shadow:0 0 0 6px rgba(204,34,0,0.2);animation:mapPulse 1.8s ease-in-out infinite;`
        : `box-shadow:0 0 0 4px rgba(201,168,76,0.25);`

    return L.divIcon({
        html: `
      <div style="position:relative;width:32px;height:44px;cursor:pointer;">
        <div style="
          width:32px;height:32px;
          background:${color};
          display:flex;align-items:center;justify-content:center;
          ${pulse}
          border:2px solid rgba(255,255,255,0.2);
        ">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
            <polyline points="9,22 9,12 15,12 15,22"/>
          </svg>
        </div>
        <div style="
          width:0;height:0;
          border-left:7px solid transparent;
          border-right:7px solid transparent;
          border-top:10px solid ${color};
          margin:0 auto;
        "></div>
      </div>`,
        iconSize: [32, 44],
        iconAnchor: [16, 44],
        popupAnchor: [0, -46],
        className: '',
    })
}

export default function MapSection({ properties, onSelectProperty }) {
    const containerRef = useRef(null)
    const mapRef = useRef(null)

    useEffect(() => {
        if (!containerRef.current || mapRef.current) return

        const map = L.map(containerRef.current, {
            center: [16.047, 108.206],
            zoom: 12,
            zoomControl: true,
        })

        // Dark map tiles (CartoDB Dark Matter)
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 19,
        }).addTo(map)

        // Add markers for all properties with valid location
        properties.forEach(p => {
            if (!p.location?.lat || !p.location?.lng) return

            const marker = L.marker([p.location.lat, p.location.lng], {
                icon: createPinIcon(p.status),
            }).addTo(map)

            const statusLabel = p.status === 'hot' ? '🔥 Hot' : p.status === 'sold' ? 'Đã bán' : 'Còn bán'
            const statusColor = p.status === 'hot' ? '#CC2200' : p.status === 'sold' ? '#666' : '#C9A84C'

            marker.bindPopup(`
        <div style="
          background:#141414;color:#F5F0E8;
          padding:0;min-width:200px;
          font-family:'Inter',system-ui,sans-serif;
        ">
          <img src="${p.images[0]}" alt="${p.title}"
            style="width:100%;height:100px;object-fit:cover;display:block;" />
          <div style="padding:10px 12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-size:10px;color:${statusColor};font-weight:700;letter-spacing:0.1em;text-transform:uppercase;">${statusLabel}</span>
              <span style="font-size:12px;background:#C9A84C;color:#0A0A0A;font-weight:700;padding:2px 7px;">${formatPrice(p.price)}</span>
            </div>
            <div style="font-size:13px;font-weight:700;color:#F5F0E8;line-height:1.3;margin-bottom:4px;">${p.title}</div>
            <div style="font-size:10px;color:#8B8070;margin-bottom:10px;">${p.district}</div>
            <button
              onclick="window.__openProperty(${p.id})"
              style="
                width:100%;background:#C9A84C;color:#0A0A0A;
                border:none;padding:7px 0;font-size:11px;
                font-weight:700;letter-spacing:0.08em;text-transform:uppercase;
                cursor:pointer;
              "
            >Xem Chi Tiết →</button>
          </div>
        </div>
      `, { maxWidth: 220, className: 'map-popup-dark' })
        })

        // Global handler for popup button clicks
        window.__openProperty = (id) => {
            const found = properties.find(p => p.id === id)
            if (found) onSelectProperty(found)
        }

        setTimeout(() => map.invalidateSize(), 150)
        mapRef.current = map

        return () => {
            delete window.__openProperty
            map.remove()
            mapRef.current = null
        }
    }, [properties])

    return (
        <section id="map" style={{ padding: '80px 0', background: 'var(--black-soft)', borderTop: '1px solid #1A1A1A' }}>
            <div className="max-w-7xl mx-auto px-6">
                {/* Section header */}
                <div className="reveal" style={{ marginBottom: 40 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                        <div style={{ width: 40, height: 1, background: 'var(--gold)' }} />
                        <span style={{ color: 'var(--gold)', fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                            Bản Đồ Dự Án
                        </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
                        <h2 className="font-display" style={{ fontSize: 40, fontWeight: 900, color: 'var(--cream)', margin: 0, lineHeight: 1.1 }}>
                            Vị trí các<br />
                            <span style={{ color: 'var(--gold)' }}>lô đất Đà Nẵng</span>
                        </h2>
                        {/* Legend */}
                        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                            {[
                                { color: '#CC2200', label: 'Nổi bật' },
                                { color: '#C9A84C', label: 'Còn bán' },
                                { color: '#555', label: 'Đã bán' },
                            ].map(({ color, label }) => (
                                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <div style={{ width: 10, height: 10, background: color }} />
                                    <span style={{ fontSize: 12, color: 'var(--cream-dim)' }}>{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Map container */}
                <div
                    ref={containerRef}
                    style={{
                        width: '100%',
                        height: 560,
                        border: '1px solid #2A2A2A',
                        position: 'relative',
                    }}
                />

                {/* Count badge */}
                <div style={{ marginTop: 14, display: 'flex', justifyContent: 'flex-end' }}>
                    <span style={{ fontSize: 12, color: 'var(--cream-dim)' }}>
                        Hiển thị{' '}
                        <span style={{ color: 'var(--gold)', fontWeight: 700 }}>
                            {properties.filter(p => p.location?.lat && p.location?.lng).length}
                        </span>{' '}
                        lô đất trên bản đồ
                    </span>
                </div>
            </div>

            {/* Dark popup override + pulse animation */}
            <style>{`
        .map-popup-dark .leaflet-popup-content-wrapper {
          background: #141414 !important;
          border: 1px solid #2A2A2A !important;
          border-radius: 0 !important;
          padding: 0 !important;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(0,0,0,0.6) !important;
        }
        .map-popup-dark .leaflet-popup-content {
          margin: 0 !important;
          width: 220px !important;
        }
        .map-popup-dark .leaflet-popup-tip {
          background: #141414 !important;
        }
        .map-popup-dark .leaflet-popup-close-button {
          color: #C9A84C !important;
          font-size: 18px !important;
          top: 6px !important;
          right: 8px !important;
        }
        @keyframes mapPulse {
          0%, 100% { box-shadow: 0 0 0 4px rgba(204,34,0,0.3); }
          50%       { box-shadow: 0 0 0 10px rgba(204,34,0,0.05); }
        }
      `}</style>
        </section>
    )
}
