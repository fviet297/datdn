import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import AdminStats from './components/admin/AdminStats'
import AdminTable from './components/admin/AdminTable'
import PropertyForm from './components/admin/PropertyForm'
import DeleteConfirm from './components/admin/DeleteConfirm'

export default function Admin() {
    const [properties, setProperties] = useState([])
    const [loading, setLoading] = useState(true)
    const [editTarget, setEditTarget] = useState(null)       // null = closed, {} = new, {...} = editing
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [deleteTarget, setDeleteTarget] = useState(null)
    const [saving, setSaving] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const [toast, setToast] = useState(null) // { msg, type: 'success'|'error' }

    const showToast = (msg, type = 'success') => {
        setToast({ msg, type })
        setTimeout(() => setToast(null), 3000)
    }

    const fetchProperties = useCallback(() => {
        setLoading(true)
        axios.get('/api/admin/properties')
            .then(r => setProperties(r.data.data))
            .catch(() => showToast('Lỗi tải dữ liệu', 'error'))
            .finally(() => setLoading(false))
    }, [])

    useEffect(() => { fetchProperties() }, [fetchProperties])

    const handleSave = async (formData) => {
        setSaving(true)
        try {
            if (editTarget?.id) {
                await axios.put(`/api/admin/properties/${editTarget.id}`, formData)
                showToast('✅ Cập nhật thành công!')
            } else {
                await axios.post('/api/admin/properties', formData)
                showToast('✅ Thêm mới thành công!')
            }
            fetchProperties()
            setIsFormOpen(false)
            setEditTarget(null)
        } catch {
            showToast('❌ Có lỗi xảy ra, vui lòng thử lại', 'error')
        } finally {
            setSaving(false)
        }
    }

    const handleDelete = async (id) => {
        setDeleting(true)
        try {
            await axios.delete(`/api/admin/properties/${id}`)
            showToast('✅ Đã xoá thành công!')
            fetchProperties()
            setDeleteTarget(null)
        } catch {
            showToast('❌ Xoá thất bại', 'error')
        } finally {
            setDeleting(false)
        }
    }

    const openAdd = () => { setEditTarget(null); setIsFormOpen(true) }
    const openEdit = (p) => { setEditTarget(p); setIsFormOpen(true) }
    const closeForm = () => { setIsFormOpen(false); setEditTarget(null) }

    return (
        <div style={{ minHeight: '100vh', background: 'var(--black)', display: 'flex', flexDirection: 'column' }}>
            {/* Top bar */}
            <header style={{ background: 'var(--black)', borderBottom: '1px solid #1A1A1A', padding: '0 28px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 28, height: 28, background: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: 13 }}>⚙</span>
                    </div>
                    <div>
                        <span className="font-display" style={{ color: 'var(--cream)', fontSize: 17, fontWeight: 700 }}>
                            ĐẤT ĐÀ NẴNG <span style={{ color: 'var(--gold)' }}>ADMIN</span>
                        </span>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <a href="/" target="_blank" rel="noreferrer"
                        style={{ fontSize: 12, color: 'var(--cream-dim)', textDecoration: 'none', border: '1px solid #2A2A2A', padding: '6px 14px', letterSpacing: '0.06em' }}
                        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--gold-dim)'}
                        onMouseLeave={e => e.currentTarget.style.borderColor = '#2A2A2A'}>
                        ↗ Xem Website
                    </a>
                    <button className="btn-gold" style={{ padding: '9px 20px', fontSize: 12 }} onClick={openAdd}>
                        + Thêm BĐS
                    </button>
                </div>
            </header>

            {/* Layout: sidebar + main */}
            <div style={{ display: 'flex', flex: 1 }}>
                {/* Sidebar */}
                <aside style={{ width: 220, background: 'var(--black-soft)', borderRight: '1px solid #1A1A1A', padding: '24px 0', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {[
                        { icon: '🏠', label: 'Bất Động Sản', active: true },
                        { icon: '📩', label: 'Yêu Cầu TV', active: false },
                        { icon: '📊', label: 'Thống Kê', active: false },
                        { icon: '⚙️', label: 'Cài Đặt', active: false },
                    ].map(({ icon, label, active }) => (
                        <div key={label}
                            style={{
                                padding: '11px 24px',
                                display: 'flex', alignItems: 'center', gap: 10,
                                background: active ? 'rgba(201,168,76,0.08)' : 'none',
                                borderLeft: active ? '3px solid var(--gold)' : '3px solid transparent',
                                cursor: 'pointer',
                                fontSize: 13,
                                color: active ? 'var(--gold)' : 'var(--cream-dim)',
                                fontWeight: active ? 600 : 400,
                                transition: 'all 0.15s',
                            }}
                            onMouseEnter={e => { if (!active) e.currentTarget.style.color = 'var(--cream)' }}
                            onMouseLeave={e => { if (!active) e.currentTarget.style.color = 'var(--cream-dim)' }}
                        >
                            <span>{icon}</span>
                            <span style={{ letterSpacing: '0.04em', fontSize: 12, textTransform: 'uppercase' }}>{label}</span>
                        </div>
                    ))}
                </aside>

                {/* Main content */}
                <main style={{ flex: 1, padding: '28px 28px', overflowY: 'auto' }}>
                    {/* Page header */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 24 }}>
                        <div>
                            <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6 }}>Quản Lý</div>
                            <h1 className="font-display" style={{ fontSize: 32, fontWeight: 900, color: 'var(--cream)', margin: 0, lineHeight: 1 }}>
                                Bất Động Sản
                            </h1>
                        </div>
                        <button className="btn-gold" onClick={openAdd}>
                            + Thêm Mới
                        </button>
                    </div>

                    {/* Stats */}
                    {!loading && <AdminStats properties={properties} />}

                    {/* Table section */}
                    <div style={{ background: 'var(--black-soft)', border: '1px solid #1A1A1A', padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, borderBottom: '1px solid #1A1A1A', paddingBottom: 16 }}>
                            <div style={{ width: 3, height: 18, background: 'var(--gold)' }} />
                            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--cream)', letterSpacing: '0.04em' }}>Danh Sách</span>
                        </div>

                        {loading ? (
                            <div style={{ textAlign: 'center', padding: 60, color: 'var(--cream-dim)' }}>
                                <div style={{ fontSize: 32, marginBottom: 12, animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</div>
                                <div>Đang tải dữ liệu...</div>
                            </div>
                        ) : (
                            <AdminTable
                                properties={properties}
                                onEdit={openEdit}
                                onDelete={setDeleteTarget}
                            />
                        )}
                    </div>
                </main>
            </div>

            {/* Modals */}
            {isFormOpen && (
                <PropertyForm
                    initial={editTarget}
                    onSave={handleSave}
                    onClose={closeForm}
                    saving={saving}
                />
            )}

            {deleteTarget && (
                <DeleteConfirm
                    property={deleteTarget}
                    onConfirm={handleDelete}
                    onClose={() => setDeleteTarget(null)}
                    deleting={deleting}
                />
            )}

            {/* Toast notification */}
            {toast && (
                <div style={{
                    position: 'fixed',
                    bottom: 28,
                    right: 28,
                    background: toast.type === 'error' ? '#1a0000' : '#0A1A0A',
                    border: `1px solid ${toast.type === 'error' ? '#CC2200' : 'var(--gold-dim)'}`,
                    color: toast.type === 'error' ? '#ff6666' : 'var(--gold)',
                    padding: '12px 20px',
                    fontSize: 14,
                    fontWeight: 600,
                    zIndex: 9999,
                    boxShadow: '0 4px 24px rgba(0,0,0,0.6)',
                    animation: 'slideUp 0.3s ease-out',
                }}>
                    {toast.msg}
                </div>
            )}

            <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
      `}</style>
        </div>
    )
}
