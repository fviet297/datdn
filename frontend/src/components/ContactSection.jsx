import { useState } from 'react'
import axios from 'axios'
import Icon from './Icon'

const contactItems = [
    { iconName: 'phone', label: 'Hotline', value: '0901 234 567' },
    { iconName: 'mail', label: 'Email', value: 'info@datdanang.vn' },
    { iconName: 'mapPin', label: 'Văn phòng', value: '30 Đống Đa, Hải Châu, Đà Nẵng' },
]

export default function ContactSection({ prefilledProperty }) {
    const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', propertyId: prefilledProperty?.id || '' })
    const [status, setStatus] = useState('idle')

    const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }))

    const handleSubmit = async e => {
        e.preventDefault()
        if (!form.name || !form.phone) return

        setStatus('loading')
        try {
            await axios.post('/api/contact', { ...form, propertyId: form.propertyId || null })
            setStatus('success')
            setForm({ name: '', phone: '', email: '', message: '', propertyId: '' })
        } catch {
            setStatus('error')
        }
    }

    return (
        <section id="contact" style={{ padding: '100px 0', background: 'var(--black)', borderTop: '1px solid #1A1A1A' }}>
            <div className="max-w-7xl mx-auto px-6">
                <div style={{ display: 'flex', gap: 80, flexWrap: 'wrap', alignItems: 'flex-start' }}>
                    {/* Left — Content */}
                    <div className="reveal" style={{ flex: '1 1 340px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                            <div style={{ width: 32, height: 1, background: 'var(--gold)' }} />
                            <span style={{ color: 'var(--gold)', fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                                Tư Vấn Miễn Phí
                            </span>
                        </div>

                        <h2 className="font-display" style={{ fontSize: 48, fontWeight: 900, color: 'var(--cream)', lineHeight: 1.1, margin: '0 0 24px' }}>
                            Sẵn sàng<br />
                            <span style={{ color: 'var(--gold)' }}>đầu tư?</span>
                        </h2>

                        <p style={{ fontSize: 16, color: 'var(--cream-dim)', lineHeight: 1.9, marginBottom: 40 }}>
                            Đội ngũ chuyên gia của chúng tôi sẽ liên hệ trong <strong style={{ color: 'var(--cream)' }}>24 giờ</strong> để
                            tư vấn lựa chọn lô đất phù hợp nhất với nhu cầu và ngân sách của bạn.
                        </p>

                        {/* Contact info */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            {contactItems.map(({ iconName, label, value }) => (
                                <div key={label} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                                    <div style={{ width: 40, height: 40, background: '#1A1A1A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <Icon name={iconName} size={18} color="var(--gold)" />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2 }}>{label}</div>
                                        <div style={{ fontSize: 15, color: 'var(--cream)', fontWeight: 500 }}>{value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right — Form */}
                    <div className="reveal reveal-delay-2" style={{ flex: '1 1 400px', background: 'var(--black-card)', border: '1px solid #222', padding: '40px 36px' }}>
                        {status === 'success' ? (
                            <div style={{ textAlign: 'center', padding: '48px 0' }}>
                                {/* Success checkmark SVG */}
                                <div style={{ width: 64, height: 64, background: 'rgba(201,168,76,0.1)', border: '2px solid var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                                    <Icon name="check" size={32} color="var(--gold)" strokeWidth={2.5} />
                                </div>
                                <h3 className="font-display" style={{ fontSize: 28, color: 'var(--gold)', margin: '0 0 12px' }}>Gửi thành công!</h3>
                                <p style={{ color: 'var(--cream-dim)', lineHeight: 1.8, margin: 0 }}>
                                    Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong vòng 24 giờ.
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                <div style={{ marginBottom: 8 }}>
                                    <h3 className="font-display" style={{ fontSize: 24, color: 'var(--cream)', margin: '0 0 4px' }}>Đăng ký tư vấn</h3>
                                    <p style={{ fontSize: 13, color: 'var(--cream-dim)', margin: 0 }}>Điền thông tin để được tư vấn miễn phí</p>
                                </div>

                                <div>
                                    <label style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                                        Họ và tên *
                                    </label>
                                    <input className="field" type="text" placeholder="Nguyễn Văn A" value={form.name} onChange={set('name')} required />
                                </div>

                                <div>
                                    <label style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                                        Số điện thoại *
                                    </label>
                                    <input className="field" type="tel" placeholder="0901 234 567" value={form.phone} onChange={set('phone')} required />
                                </div>

                                <div>
                                    <label style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                                        Email
                                    </label>
                                    <input className="field" type="email" placeholder="email@gmail.com" value={form.email} onChange={set('email')} />
                                </div>

                                <div>
                                    <label style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                                        Nội dung cần tư vấn
                                    </label>
                                    <textarea
                                        className="field"
                                        style={{ minHeight: 100, resize: 'vertical' }}
                                        placeholder="Tôi muốn tìm lô đất tại Ngũ Hành Sơn, khoảng 5 tỷ..."
                                        value={form.message}
                                        onChange={set('message')}
                                    />
                                </div>

                                {status === 'error' && (
                                    <div style={{ background: '#1a0000', border: '1px solid #660000', color: '#ff6666', padding: '10px 14px', fontSize: 13 }}>
                                        Có lỗi xảy ra. Vui lòng thử lại hoặc gọi hotline.
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="btn-gold"
                                    style={{ justifyContent: 'center', marginTop: 8, gap: 10 }}
                                    disabled={status === 'loading'}
                                >
                                    {status === 'loading' ? (
                                        <>
                                            <Icon name="clock" size={16} color="var(--black)" />
                                            Đang gửi...
                                        </>
                                    ) : (
                                        <>
                                            <Icon name="mail" size={16} color="var(--black)" />
                                            Gửi Yêu Cầu Tư Vấn
                                        </>
                                    )}
                                </button>

                                <p style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 11, color: 'var(--cream-dim)', textAlign: 'center', margin: 0, letterSpacing: '0.04em' }}>
                                    <Icon name="shield" size={13} color="var(--gold-dim)" />
                                    Thông tin của bạn được bảo mật tuyệt đối
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
