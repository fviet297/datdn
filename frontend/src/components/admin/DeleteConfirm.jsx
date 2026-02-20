export default function DeleteConfirm({ property, onConfirm, onClose, deleting }) {
    if (!property) return null

    return (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
            <div style={{
                background: 'var(--black-soft)',
                border: '1px solid #551111',
                width: '100%',
                maxWidth: 440,
                marginTop: 100,
                padding: '36px 32px',
                textAlign: 'center',
            }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
                <h3 className="font-display" style={{ fontSize: 22, color: 'var(--cream)', margin: '0 0 12px' }}>
                    Xác nhận xoá?
                </h3>
                <p style={{ fontSize: 14, color: 'var(--cream-dim)', lineHeight: 1.8, margin: '0 0 8px' }}>
                    Bạn sắp xoá bất động sản:
                </p>
                <p style={{ fontSize: 15, color: '#CC4444', fontWeight: 600, margin: '0 0 28px', lineHeight: 1.5 }}>
                    «{property.title}»
                </p>
                <p style={{ fontSize: 12, color: '#664444', margin: '0 0 28px' }}>
                    Hành động này không thể hoàn tác.
                </p>
                <div style={{ display: 'flex', gap: 12 }}>
                    <button onClick={onClose} className="btn-outline" style={{ flex: 1, justifyContent: 'center' }}>
                        Huỷ Bỏ
                    </button>
                    <button
                        onClick={() => onConfirm(property.id)}
                        disabled={deleting}
                        style={{
                            flex: 1,
                            padding: '13px',
                            background: '#CC2200',
                            color: '#fff',
                            border: 'none',
                            cursor: 'pointer',
                            fontWeight: 700,
                            fontSize: 13,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            opacity: deleting ? 0.6 : 1,
                        }}>
                        {deleting ? '⏳ Đang xoá...' : '🗑 Xoá Ngay'}
                    </button>
                </div>
            </div>
        </div>
    )
}
