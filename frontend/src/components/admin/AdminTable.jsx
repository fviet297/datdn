import { useState, useMemo } from 'react'

const formatPrice = p => p >= 1e9 ? `${(p / 1e9).toFixed(1)} tỷ` : `${(p / 1e6).toFixed(0)} tr`

export default function AdminTable({ properties, onEdit, onDelete }) {
    const [search, setSearch] = useState('')
    const [sortKey, setSortKey] = useState('id')
    const [sortDir, setSortDir] = useState('asc')
    const [page, setPage] = useState(1)
    const PER_PAGE = 8

    const filtered = useMemo(() => {
        const q = search.toLowerCase()
        return properties
            .filter(p => !q || p.title.toLowerCase().includes(q) || p.district.toLowerCase().includes(q))
            .sort((a, b) => {
                const va = a[sortKey], vb = b[sortKey]
                return sortDir === 'asc' ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1)
            })
    }, [properties, search, sortKey, sortDir])

    const pages = Math.ceil(filtered.length / PER_PAGE)
    const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

    const toggleSort = key => {
        if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
        else { setSortKey(key); setSortDir('asc') }
        setPage(1)
    }

    const SortIcon = ({ k }) => (
        <span style={{ color: sortKey === k ? 'var(--gold)' : '#444', fontSize: 10, marginLeft: 4 }}>
            {sortKey === k ? (sortDir === 'asc' ? '▲' : '▼') : '⬍'}
        </span>
    )

    return (
        <div>
            {/* Search bar */}
            <div style={{ marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
                <input
                    className="field"
                    style={{ maxWidth: 320 }}
                    placeholder="🔍  Tìm theo tên, phường/xã..."
                    value={search}
                    onChange={e => { setSearch(e.target.value); setPage(1) }}
                />
                <span style={{ fontSize: 12, color: 'var(--cream-dim)' }}>
                    {filtered.length} kết quả
                </span>
            </div>

            {/* Table */}
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid var(--gold-dim)', background: 'var(--black)' }}>
                            {[
                                { key: 'id', label: 'ID', w: 50 },
                                { key: 'title', label: 'Tên Bất Động Sản', w: 260 },
                                { key: 'district', label: 'Phường/Xã', w: 120 },
                                { key: 'price', label: 'Giá', w: 100 },
                                { key: 'area', label: 'DT (m²)', w: 80 },
                                { key: 'status', label: 'Trạng Thái', w: 100 },
                            ].map(col => (
                                <th key={col.key}
                                    onClick={() => toggleSort(col.key)}
                                    style={{ textAlign: 'left', padding: '10px 14px', color: 'var(--cream-dim)', fontWeight: 600, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer', userSelect: 'none', minWidth: col.w, whiteSpace: 'nowrap' }}>
                                    {col.label}<SortIcon k={col.key} />
                                </th>
                            ))}
                            <th style={{ padding: '10px 14px', color: 'var(--cream-dim)', fontWeight: 600, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'right' }}>
                                Thao Tác
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {paged.map((p, i) => (
                            <tr key={p.id}
                                style={{
                                    borderBottom: '1px solid #1E1E1E',
                                    background: i % 2 === 0 ? 'var(--black-card)' : 'var(--black)',
                                    transition: 'background 0.15s',
                                }}
                                onMouseEnter={e => e.currentTarget.style.background = '#1E1A0A'}
                                onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'var(--black-card)' : 'var(--black)'}
                            >
                                <td style={{ padding: '12px 14px', color: 'var(--gold-dim)', fontWeight: 700 }}>#{p.id}</td>
                                <td style={{ padding: '12px 14px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <img src={p.images[0]} alt="" style={{ width: 42, height: 36, objectFit: 'cover', flexShrink: 0 }} />
                                        <span style={{ color: 'var(--cream)', fontWeight: 500, lineHeight: 1.4 }}>
                                            {p.title.length > 42 ? p.title.slice(0, 42) + '…' : p.title}
                                        </span>
                                    </div>
                                </td>
                                <td style={{ padding: '12px 14px', color: 'var(--cream-dim)' }}>{p.district}</td>
                                <td style={{ padding: '12px 14px', color: 'var(--gold)', fontWeight: 700 }}>{formatPrice(p.price)}</td>
                                <td style={{ padding: '12px 14px', color: 'var(--cream-dim)' }}>{p.area}</td>
                                <td style={{ padding: '12px 14px' }}>
                                    {p.status === 'hot'
                                        ? <span className="badge-hot">🔥 Hot</span>
                                        : <span className="badge-available">Còn Bán</span>}
                                </td>
                                <td style={{ padding: '12px 14px', textAlign: 'right' }}>
                                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                                        <button onClick={() => onEdit(p)}
                                            style={{ background: 'none', border: '1px solid var(--gold-dim)', color: 'var(--gold)', cursor: 'pointer', padding: '5px 14px', fontSize: 12, letterSpacing: '0.05em', transition: 'background 0.2s' }}
                                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,168,76,0.1)'}
                                            onMouseLeave={e => e.currentTarget.style.background = 'none'}>
                                            Sửa
                                        </button>
                                        <button onClick={() => onDelete(p)}
                                            style={{ background: 'none', border: '1px solid #551111', color: '#CC4444', cursor: 'pointer', padding: '5px 14px', fontSize: 12, letterSpacing: '0.05em', transition: 'background 0.2s' }}
                                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(204,68,68,0.1)'}
                                            onMouseLeave={e => e.currentTarget.style.background = 'none'}>
                                            Xoá
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {paged.length === 0 && (
                            <tr>
                                <td colSpan={7} style={{ padding: '48px', textAlign: 'center', color: 'var(--cream-dim)', fontSize: 14 }}>
                                    Không tìm thấy bất động sản nào.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {pages > 1 && (
                <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end', marginTop: 16 }}>
                    {Array.from({ length: pages }, (_, i) => i + 1).map(n => (
                        <button key={n} onClick={() => setPage(n)}
                            style={{
                                width: 32, height: 32,
                                background: n === page ? 'var(--gold)' : 'var(--black-card)',
                                border: n === page ? 'none' : '1px solid #2A2A2A',
                                color: n === page ? 'var(--black)' : 'var(--cream-dim)',
                                cursor: 'pointer',
                                fontSize: 12,
                                fontWeight: n === page ? 700 : 400,
                            }}>
                            {n}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}
