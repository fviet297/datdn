import { useState, useEffect } from 'react'

import ImageUploader from './ImageUploader'
import LocationPicker from './LocationPicker'
import useWards from '../../hooks/useWards'

const DIRECTIONS = ['Đông', 'Tây', 'Nam', 'Bắc', 'Đông Nam', 'Đông Bắc', 'Tây Nam', 'Tây Bắc']


const emptyForm = {
    title: '', district: '', address: '',
    lat: null, lng: null,
    price: '', area: '', width: '', length: '',
    direction: 'Nam', legalStatus: 'Sổ đỏ chính chủ', status: 'available',
    images: [],
    features: '', description: '',
}

function Field({ label, required, children }) {
    return (
        <div>
            <label style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                {label} {required && <span style={{ color: '#CC2200' }}>*</span>}
            </label>
            {children}
        </div>
    )
}

function initFromProp(initial) {
    if (!initial) return emptyForm
    return {
        ...initial,
        lat: initial.location?.lat ?? null,
        lng: initial.location?.lng ?? null,
        images: Array.isArray(initial.images) ? [...initial.images] : [],
        features: Array.isArray(initial.features) ? initial.features.join('\n') : (initial.features || ''),
    }
}

export default function PropertyForm({ initial, onSave, onClose, saving }) {
    const [form, setForm] = useState(() => initFromProp(initial))
    const { wards, loading: wardsLoading } = useWards()

    useEffect(() => {
        setForm(initFromProp(initial))
    }, [initial])

    const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }))

    const handleSubmit = e => {
        e.preventDefault()
        onSave({
            ...form,
            images: Array.isArray(form.images) ? form.images : [],
            features: form.features.split('\n').map(s => s.trim()).filter(Boolean),
        })
    }

    const isEdit = !!initial

    return (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
            <div style={{
                background: 'var(--black-soft)',
                border: '1px solid #2A2A2A',
                width: '100%',
                maxWidth: 780,
                marginTop: 16,
                marginBottom: 16,
            }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid #222', background: 'var(--black)', position: 'sticky', top: 0, zIndex: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 3, height: 20, background: 'var(--gold)' }} />
                        <span className="font-display" style={{ fontSize: 18, fontWeight: 700, color: 'var(--cream)' }}>
                            {isEdit ? '✏️ Chỉnh Sửa Bất Động Sản' : '➕ Thêm Bất Động Sản Mới'}
                        </span>
                    </div>
                    <button onClick={onClose} style={{ background: 'none', border: '1px solid #333', color: 'var(--cream-dim)', cursor: 'pointer', padding: '4px 12px', fontSize: 13 }}>
                        ✕
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 20, maxHeight: 'calc(100vh - 120px)', overflowY: 'auto' }}>

                    {/* ── THÔNG TIN CƠ BẢN ── */}
                    <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: '1px solid #1A1A1A', paddingBottom: 8 }}>
                        Thông Tin Cơ Bản
                    </div>

                    <Field label="Tên Bất Động Sản" required>
                        <input className="field" value={form.title} onChange={set('title')} required placeholder="VD: Đất nền biệt thự Ngũ Hành Sơn" />
                    </Field>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <Field label="Phường / Xã" required>
                            <select className="field" value={form.district} onChange={set('district')} required disabled={wardsLoading}>
                                <option value="">{wardsLoading ? 'Đang tải...' : '— Chọn phường/xã —'}</option>
                                {wards.map(w => <option key={w} value={w}>{w}</option>)}
                            </select>
                        </Field>
                        <Field label="Trạng Thái">
                            <select className="field" value={form.status} onChange={set('status')}>
                                <option value="available">Còn Bán</option>
                                <option value="hot">🔥 Hot</option>
                                <option value="sold">Đã Bán</option>
                            </select>
                        </Field>
                    </div>

                    <Field label="Địa Chỉ">
                        <input className="field" value={form.address} onChange={set('address')} placeholder="Số nhà, đường, phường" />
                    </Field>

                    {/* ── GIÁ & DIỆN TÍCH ── */}
                    <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: '1px solid #1A1A1A', paddingBottom: 8, marginTop: 4 }}>
                        Giá & Diện Tích
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <Field label="Giá (VNĐ)" required>
                            <input className="field" type="number" value={form.price} onChange={set('price')} required placeholder="4200000000" min="0" />
                        </Field>
                        <Field label="Diện Tích (m²)" required>
                            <input className="field" type="number" value={form.area} onChange={set('area')} required placeholder="120" min="0" />
                        </Field>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                        <Field label="Mặt Tiền (m)">
                            <input className="field" type="number" value={form.width} onChange={set('width')} placeholder="6" />
                        </Field>
                        <Field label="Chiều Dài (m)">
                            <input className="field" type="number" value={form.length} onChange={set('length')} placeholder="20" />
                        </Field>
                        <Field label="Hướng">
                            <select className="field" value={form.direction} onChange={set('direction')}>
                                {DIRECTIONS.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </Field>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
                        <Field label="Pháp Lý">
                            <select className="field" value={form.legalStatus} onChange={set('legalStatus')}>
                                <option>Sổ đỏ chính chủ</option>
                                <option>Sổ hồng</option>
                                <option>Đang hoàn thiện</option>
                            </select>
                        </Field>
                    </div>

                    {/* ── VỊ TRÍ TRÊN BẢN ĐỒ ── */}
                    <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: '1px solid #1A1A1A', paddingBottom: 8, marginTop: 4 }}>
                        Vị Trí Trên Bản Đồ
                    </div>

                    <LocationPicker
                        lat={form.lat}
                        lng={form.lng}
                        onChange={({ lat, lng }) => setForm(f => ({ ...f, lat: lat || null, lng: lng || null }))}
                    />

                    {/* ── HÌNH ẢNH ── */}
                    <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: '1px solid #1A1A1A', paddingBottom: 8, marginTop: 4 }}>
                        Hình Ảnh
                    </div>

                    <ImageUploader
                        images={form.images}
                        onChange={imgs => setForm(f => ({ ...f, images: imgs }))}
                    />

                    {/* ── MÔ TẢ & TÍNH NĂNG ── */}
                    <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', borderBottom: '1px solid #1A1A1A', paddingBottom: 8, marginTop: 4 }}>
                        Mô Tả & Tính Năng
                    </div>

                    <Field label="Điểm Nổi Bật (mỗi dòng 1 mục)">
                        <textarea className="field" rows={3} value={form.features} onChange={set('features')}
                            placeholder={"Gần biển 500m\nĐường nội bộ 12m\nSổ đỏ"} style={{ resize: 'vertical' }} />
                    </Field>

                    <Field label="Mô Tả Chi Tiết">
                        <textarea className="field" rows={4} value={form.description} onChange={set('description')}
                            placeholder="Mô tả chi tiết về lô đất..." style={{ resize: 'vertical' }} />
                    </Field>

                    {/* Footer actions */}
                    <div style={{ display: 'flex', gap: 12, paddingTop: 12, borderTop: '1px solid #222', position: 'sticky', bottom: 0, background: 'var(--black-soft)', marginLeft: -28, marginRight: -28, paddingLeft: 28, paddingRight: 28, paddingBottom: 8 }}>
                        <button type="submit" className="btn-gold" disabled={saving} style={{ flex: 1, justifyContent: 'center' }}>
                            {saving ? '⏳ Đang lưu...' : isEdit ? '💾 Cập Nhật' : '➕ Thêm Mới'}
                        </button>
                        <button type="button" onClick={onClose} className="btn-outline" style={{ minWidth: 100, justifyContent: 'center' }}>
                            Huỷ
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
