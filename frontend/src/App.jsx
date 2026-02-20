import { useState, useEffect, useRef } from 'react'
import axios from 'axios'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FilterBar, { PRICE_RANGES } from './components/FilterBar'
import PropertyCard from './components/PropertyCard'
import PropertyModal from './components/PropertyModal'
import MapSection from './components/MapSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  })
}

export default function App() {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const [contactProperty, setContactProperty] = useState(null)
  const [filters, setFilters] = useState({ district: 'Tất Cả', priceRange: 'Tất cả', minArea: '' })
  const contactRef = useRef(null)

  useScrollReveal()

  useEffect(() => {
    axios.get('/api/properties')
      .then(r => setProperties(r.data.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const filtered = properties.filter(p => {
    const byDistrict = filters.district === 'Tất Cả' || p.district === filters.district
    const priceRange = PRICE_RANGES.find(r => r.label === filters.priceRange) || PRICE_RANGES[0]
    const byPrice = p.price >= priceRange.min && p.price <= priceRange.max
    const byArea = !filters.minArea || p.area >= Number(filters.minArea)
    return byDistrict && byPrice && byArea
  })

  const scrollToContact = (property) => {
    setContactProperty(property || null)
    setTimeout(() => contactRef.current?.scrollIntoView({ behavior: 'smooth' }), 100)
  }

  // Prevent body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = selectedProperty ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [selectedProperty])

  return (
    <div>
      <Navbar />

      <Hero onCTA={() => scrollToContact()} />

      <FilterBar filters={filters} onChange={setFilters} total={filtered.length} />

      {/* Properties Section */}
      <section id="properties" style={{ padding: '80px 0', background: 'var(--black)' }}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Section header */}
          <div className="reveal" style={{ marginBottom: 56 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 40, height: 1, background: 'var(--gold)' }} />
              <span style={{ color: 'var(--gold)', fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                Danh Mục Bất Động Sản
              </span>
            </div>
            <h2 className="font-display" style={{ fontSize: 48, fontWeight: 900, color: 'var(--cream)', margin: 0, lineHeight: 1.1 }}>
              Đất Đà Nẵng<br />
              <span style={{ color: 'var(--gold)' }}>Chọn Lọc</span>
            </h2>
          </div>

          {/* Grid */}
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 1 }}>
              {Array(6).fill(0).map((_, i) => (
                <div key={i} style={{ height: 380, background: '#1A1A1A', animation: 'pulse 1.5s ease-in-out infinite' }} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--cream-dim)' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
              <p>Không tìm thấy lô đất phù hợp. Hãy thử thay đổi bộ lọc.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 1 }}>
              {filtered.map((p, i) => (
                <PropertyCard
                  key={p.id}
                  property={p}
                  onClick={setSelectedProperty}
                  style={{ animationDelay: `${i * 0.05}s` }}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Map Section */}
      <MapSection properties={properties} onSelectProperty={setSelectedProperty} />

      {/* Why us section */}
      <section style={{ padding: '80px 0', background: 'var(--black-soft)', borderTop: '1px solid #1A1A1A' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: 56 }}>
            <div className="gold-divider" style={{ marginBottom: 20 }} />
            <h2 className="font-display" style={{ fontSize: 40, fontWeight: 900, color: 'var(--cream)', margin: 0 }}>
              Tại sao chọn <span style={{ color: 'var(--gold)' }}>chúng tôi?</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 1 }}>
            {[
              { icon: '📋', title: 'Pháp Lý Minh Bạch', desc: '100% sổ đỏ chính chủ, không tranh chấp' },
              { icon: '📍', title: 'Vị Trí Chiến Lược', desc: 'Lựa chọn vị trí có tiềm năng tăng giá cao' },
              { icon: '💎', title: 'Giá Tốt Nhất', desc: 'Cam kết giá thị trường, không ẩn phí' },
              { icon: '🤝', title: 'Hỗ Trợ Toàn Diện', desc: 'Tư vấn từ A–Z, hỗ trợ vay ngân hàng' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="reveal"
                style={{ background: 'var(--black)', padding: '40px 28px', borderLeft: '2px solid #1A1A1A', transition: 'border-color 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.borderLeftColor = 'var(--gold)'}
                onMouseLeave={e => e.currentTarget.style.borderLeftColor = '#1A1A1A'}
              >
                <div style={{ fontSize: 36, marginBottom: 16 }}>{icon}</div>
                <h3 className="font-display" style={{ fontSize: 20, color: 'var(--cream)', margin: '0 0 10px', fontWeight: 700 }}>{title}</h3>
                <p style={{ fontSize: 13, color: 'var(--cream-dim)', lineHeight: 1.8, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <div ref={contactRef}>
        <ContactSection prefilledProperty={contactProperty} />
      </div>

      <Footer />

      {/* Modal */}
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          onContact={(p) => {
            setSelectedProperty(null)
            scrollToContact(p)
          }}
        />
      )}

      <style>{`
        @keyframes pulse {
          0%,100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
      `}</style>
    </div>
  )
}
