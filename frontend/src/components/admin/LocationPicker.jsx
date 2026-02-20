import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix broken default marker paths in Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// Default center: Da Nang city center
const DEFAULT_LAT = 16.047
const DEFAULT_LNG = 108.206

export default function LocationPicker({ lat, lng, onChange }) {
    const containerRef = useRef(null)
    const mapRef = useRef(null)
    const markerRef = useRef(null)

    useEffect(() => {
        if (!containerRef.current || mapRef.current) return

        const initLat = lat || DEFAULT_LAT
        const initLng = lng || DEFAULT_LNG

        const map = L.map(containerRef.current, {
            center: [initLat, initLng],
            zoom: lat ? 15 : 13,
            zoomControl: true,
        })

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>',
            maxZoom: 19,
        }).addTo(map)

        // Custom gold pin icon
        const pinIcon = L.divIcon({
            html: `<div style="
        position:relative;
        width:28px; height:40px;
      ">
        <div style="
          width:28px; height:28px;
          background:var(--gold);
          display:flex; align-items:center; justify-content:center;
          font-size:15px;
          box-shadow:0 0 0 4px rgba(201,168,76,0.3);
        ">📍</div>
        <div style="
          width:0; height:0;
          border-left:6px solid transparent;
          border-right:6px solid transparent;
          border-top:10px solid var(--gold);
          margin:0 auto;
        "></div>
      </div>`,
            iconSize: [28, 40],
            iconAnchor: [14, 40],
            popupAnchor: [0, -42],
            className: '',
        })

        // Place initial marker if coords exist
        if (lat && lng) {
            markerRef.current = L.marker([lat, lng], { icon: pinIcon, draggable: true }).addTo(map)
            markerRef.current.bindPopup('Kéo để di chuyển vị trí').openPopup()
            markerRef.current.on('dragend', () => {
                const { lat: la, lng: lo } = markerRef.current.getLatLng()
                onChange({ lat: +la.toFixed(7), lng: +lo.toFixed(7) })
            })
        }

        // Click on map → place/move marker
        map.on('click', (e) => {
            const { lat: la, lng: lo } = e.latlng
            const rounded = { lat: +la.toFixed(7), lng: +lo.toFixed(7) }

            if (markerRef.current) {
                markerRef.current.setLatLng([rounded.lat, rounded.lng])
            } else {
                markerRef.current = L.marker([rounded.lat, rounded.lng], { icon: pinIcon, draggable: true }).addTo(map)
                markerRef.current.on('dragend', () => {
                    const { lat: la2, lng: lo2 } = markerRef.current.getLatLng()
                    onChange({ lat: +la2.toFixed(7), lng: +lo2.toFixed(7) })
                })
            }
            onChange(rounded)
        })

        // Force re-render tiles (important inside modal)
        setTimeout(() => map.invalidateSize(), 100)
        mapRef.current = map

        return () => {
            map.remove()
            mapRef.current = null
            markerRef.current = null
        }
    }, []) // Only once on mount

    // Sync marker if lat/lng changed from outside (e.g. form reset)
    useEffect(() => {
        if (!mapRef.current) return
        if (!lat || !lng) {
            if (markerRef.current) { markerRef.current.remove(); markerRef.current = null }
            return
        }
        if (markerRef.current) {
            markerRef.current.setLatLng([lat, lng])
        }
    }, [lat, lng])

    return (
        <div>
            <div
                ref={containerRef}
                style={{ width: '100%', height: 280, border: '1px solid #2A2A2A' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, fontSize: 12 }}>
                <span style={{ color: 'var(--cream-dim)' }}>
                    {lat && lng
                        ? `📍 ${lat.toFixed(6)}, ${lng.toFixed(6)}`
                        : <span style={{ color: '#555' }}>Click vào bản đồ để chọn vị trí lô đất</span>
                    }
                </span>
                {lat && lng && (
                    <button type="button" onClick={() => onChange({ lat: null, lng: null })}
                        style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: 11, textDecoration: 'underline' }}>
                        Xoá vị trí
                    </button>
                )}
            </div>
        </div>
    )
}
