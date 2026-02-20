export default function Footer() {
    return (
        <footer style={{ background: 'var(--black)', borderTop: '1px solid #1A1A1A', padding: '48px 0 24px' }}>
            <div className="max-w-7xl mx-auto px-6">
                <div style={{ display: 'flex', gap: 60, flexWrap: 'wrap', marginBottom: 48 }}>
                    {/* Brand */}
                    <div style={{ flex: '2 1 240px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                            <div style={{ width: 28, height: 28, background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--black)">
                                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                                </svg>
                            </div>
                            <span className="font-display font-bold" style={{ color: 'var(--cream)', fontSize: 18 }}>
                                ĐẤT <span style={{ color: 'var(--gold)' }}>ĐÀ NẴNG</span>
                            </span>
                        </div>
                        <p style={{ fontSize: 13, color: 'var(--cream-dim)', lineHeight: 1.9, margin: '0 0 20px', maxWidth: 280 }}>
                            Đơn vị tư vấn và môi giới bất động sản đất nền Đà Nẵng uy tín hàng đầu. Sổ đỏ chính chủ, pháp lý minh bạch.
                        </p>
                        <div style={{ display: 'flex', gap: 10 }}>
                            {['FB', 'ZL', 'YT'].map(s => (
                                <div key={s} style={{ width: 36, height: 36, border: '1px solid #2A2A2A', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cream-dim)', fontSize: 12, cursor: 'pointer', transition: 'border-color 0.2s, color 0.2s' }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)' }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#2A2A2A'; e.currentTarget.style.color = 'var(--cream-dim)' }}>
                                    {s}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div style={{ flex: '1 1 140px' }}>
                        <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 16, fontWeight: 600 }}>Trang</div>
                        {['Trang Chủ', 'Dự Án', 'Vị Trí', 'Liên Hệ'].map(l => (
                            <div key={l} style={{ fontSize: 13, color: 'var(--cream-dim)', marginBottom: 10, cursor: 'pointer', transition: 'color 0.2s' }}
                                onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
                                onMouseLeave={e => e.currentTarget.style.color = 'var(--cream-dim)'}>
                                {l}
                            </div>
                        ))}
                    </div>

                    <div style={{ flex: '1 1 140px' }}>
                        <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 16, fontWeight: 600 }}>Khu Vực</div>
                        {['Ngũ Hành Sơn', 'Sơn Trà', 'Hải Châu', 'Cẩm Lệ', 'Liên Chiểu'].map(l => (
                            <div key={l} style={{ fontSize: 13, color: 'var(--cream-dim)', marginBottom: 10 }}>{l}</div>
                        ))}
                    </div>

                    {/* Contact */}
                    <div style={{ flex: '1 1 200px' }}>
                        <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 16, fontWeight: 600 }}>Liên Hệ</div>
                        <div style={{ fontSize: 13, color: 'var(--cream-dim)', lineHeight: 2.2 }}>
                            <div>📞 0901 234 567</div>
                            <div>📧 info@datdanang.vn</div>
                            <div>📍 30 Đống Đa, Hải Châu</div>
                            <div>🕐 Thứ 2 – Chủ nhật: 8h–18h</div>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div style={{ borderTop: '1px solid #1A1A1A', paddingTop: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                    <p style={{ fontSize: 11, color: '#444', margin: 0, letterSpacing: '0.06em' }}>
                        © 2026 Đất Đà Nẵng. Bất động sản Đà Nẵng uy tín.
                    </p>
                    <p style={{ fontSize: 11, color: '#333', margin: 0 }}>
                        Keyword: đất Đà Nẵng · bất động sản Đà Nẵng · đất nền Đà Nẵng 2026
                    </p>
                </div>
            </div>
        </footer>
    )
}
