import { useState } from 'react'

const navLinks = [
    { label: 'Trang Chủ', href: '#hero' },
    { label: 'Dự Án', href: '#properties' },
    { label: 'Bản Đồ', href: '#map' },
    { label: 'Liên Hệ', href: '#contact' },
]

export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50"
            style={{ background: 'rgba(10,10,10,0.95)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #222' }}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
                {/* Logo */}
                <a href="#hero" className="flex items-center gap-3" style={{ textDecoration: 'none' }}>
                    <div style={{ width: 28, height: 28, background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--black)">
                            <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                            <polyline points="9,22 9,12 15,12 15,22" fill="none" stroke="var(--black)" strokeWidth="2" />
                        </svg>
                    </div>
                    <span className="font-display font-bold" style={{ color: 'var(--cream)', fontSize: 18, letterSpacing: '0.02em' }}>
                        ĐẤT <span style={{ color: 'var(--gold)' }}>ĐÀ NẴNG</span>
                    </span>
                </a>

                {/* Desktop links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map(l => (
                        <a key={l.label} href={l.href}
                            style={{ color: 'var(--cream-dim)', fontSize: 13, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', textDecoration: 'none', transition: 'color 0.2s' }}
                            onMouseEnter={e => e.target.style.color = 'var(--gold)'}
                            onMouseLeave={e => e.target.style.color = 'var(--cream-dim)'}
                        >
                            {l.label}
                        </a>
                    ))}
                    <a href="#contact" className="btn-gold" style={{ padding: '9px 20px', fontSize: 12, textDecoration: 'none' }}>
                        Tư Vấn Ngay
                    </a>
                </div>

                {/* Mobile burger */}
                <button className="md:hidden" onClick={() => setOpen(!open)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                    <div style={{ width: 24, height: 2, background: 'var(--gold)', marginBottom: 5, transition: 'all 0.3s', transform: open ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
                    <div style={{ width: 24, height: 2, background: 'var(--gold)', marginBottom: 5, opacity: open ? 0 : 1 }} />
                    <div style={{ width: 24, height: 2, background: 'var(--gold)', transform: open ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div style={{ background: 'var(--black-soft)', borderTop: '1px solid #222', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {navLinks.map(l => (
                        <a key={l.label} href={l.href} onClick={() => setOpen(false)}
                            style={{ color: 'var(--cream-dim)', fontSize: 14, fontWeight: 500, textDecoration: 'none', letterSpacing: '0.06em' }}>
                            {l.label}
                        </a>
                    ))}
                    <a href="#contact" className="btn-gold" style={{ textAlign: 'center', textDecoration: 'none' }} onClick={() => setOpen(false)}>
                        Tư Vấn Ngay
                    </a>
                </div>
            )}
        </nav>
    )
}
