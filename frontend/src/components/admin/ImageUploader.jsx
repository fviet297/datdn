import { useState, useRef } from 'react'
import axios from 'axios'

export default function ImageUploader({ images = [], onChange }) {
    const [uploading, setUploading] = useState(false)
    const [error, setError] = useState(null)
    const inputRef = useRef(null)
    const dragRef = useRef(null)
    const [dragging, setDragging] = useState(false)

    const uploadFiles = async (files) => {
        if (!files.length) return
        const allowed = [...files].filter(f => f.type.startsWith('image/'))
        if (!allowed.length) { setError('Chỉ chấp nhận file ảnh (jpg, png, webp...)'); return }

        setError(null)
        setUploading(true)
        try {
            const fd = new FormData()
            allowed.forEach(f => fd.append('images', f))
            const { data } = await axios.post('/api/admin/upload', fd, {
                headers: { 'Content-Type': 'multipart/form-data' },
            })
            onChange([...images, ...data.urls])
        } catch {
            setError('Upload thất bại. Thử lại.')
        } finally {
            setUploading(false)
        }
    }

    const removeImage = (idx) => {
        const next = [...images]
        next.splice(idx, 1)
        onChange(next)
    }

    const moveImage = (from, to) => {
        const next = [...images]
        const [moved] = next.splice(from, 1)
        next.splice(to, 0, moved)
        onChange(next)
    }

    const onDragOver = (e) => { e.preventDefault(); setDragging(true) }
    const onDragLeave = () => setDragging(false)
    const onDrop = (e) => { e.preventDefault(); setDragging(false); uploadFiles(e.dataTransfer.files) }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Drop zone */}
            <div
                ref={dragRef}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={() => inputRef.current?.click()}
                style={{
                    border: `2px dashed ${dragging ? 'var(--gold)' : '#2A2A2A'}`,
                    background: dragging ? 'rgba(201,168,76,0.04)' : 'var(--black)',
                    padding: '28px 20px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    userSelect: 'none',
                }}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: 'none' }}
                    onChange={e => uploadFiles(e.target.files)}
                />
                {uploading ? (
                    <div style={{ color: 'var(--gold)', fontSize: 14 }}>
                        <div style={{ fontSize: 28, marginBottom: 8, animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</div>
                        <div>Đang upload...</div>
                    </div>
                ) : (
                    <>
                        <div style={{ fontSize: 32, marginBottom: 8 }}>📷</div>
                        <div style={{ fontSize: 14, color: 'var(--cream)', fontWeight: 500, marginBottom: 4 }}>
                            Kéo thả ảnh vào đây hoặc click để chọn
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--cream-dim)' }}>
                            Hỗ trợ JPG, PNG, WEBP — tối đa 10 ảnh, mỗi ảnh &lt; 10 MB
                        </div>
                    </>
                )}
            </div>

            {error && (
                <div style={{ background: '#1a0000', border: '1px solid #660000', color: '#ff6666', padding: '8px 12px', fontSize: 12 }}>
                    {error}
                </div>
            )}

            {/* Preview grid */}
            {images.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: 6 }}>
                    {images.map((url, i) => (
                        <div key={`${url}-${i}`} style={{ position: 'relative', aspectRatio: '4/3', background: '#1A1A1A', overflow: 'hidden' }}>
                            <img src={url} alt={`ảnh ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                onError={e => { e.currentTarget.style.opacity = 0.3 }}
                            />
                            {/* Badge: first = cover */}
                            {i === 0 && (
                                <div style={{ position: 'absolute', top: 4, left: 4, background: 'var(--gold)', color: '#000', fontSize: 9, padding: '2px 5px', fontWeight: 700, letterSpacing: '0.05em' }}>
                                    COVER
                                </div>
                            )}
                            {/* Controls */}
                            <div style={{ position: 'absolute', top: 0, right: 0, display: 'flex', flexDirection: 'column' }}>
                                <button onClick={() => removeImage(i)} title="Xoá"
                                    style={{ all: 'unset', cursor: 'pointer', background: 'rgba(204,34,0,0.85)', color: '#fff', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>
                                    ✕
                                </button>
                                {i > 0 && (
                                    <button onClick={() => moveImage(i, i - 1)} title="Lên trước"
                                        style={{ all: 'unset', cursor: 'pointer', background: 'rgba(20,20,20,0.75)', color: 'var(--gold)', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>
                                        ←
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {images.length > 0 && (
                <div style={{ fontSize: 11, color: 'var(--cream-dim)' }}>
                    {images.length} ảnh · Ảnh đầu tiên là ảnh bìa · Nhấn ← để đổi thứ tự
                </div>
            )}

            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
    )
}
