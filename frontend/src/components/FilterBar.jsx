import { useState, useEffect } from 'react'
import useWards from '../hooks/useWards'

const PRICE_RANGES = [
    { label: 'Tất cả', min: 0, max: Infinity },
    { label: 'Dưới 2 tỷ', min: 0, max: 2e9 },
    { label: '2 - 5 tỷ', min: 2e9, max: 5e9 },
    { label: '5 - 15 tỷ', min: 5e9, max: 15e9 },
    { label: 'Trên 15 tỷ', min: 15e9, max: Infinity },
]

export default function FilterBar({ filters, onChange, total }) {
    const { wards, loading } = useWards()

    return (
        <div
            id="filter"
            style={{
                position: 'sticky',
                top: 64,
                zIndex: 40,
                background: 'var(--black-soft)',
                borderBottom: '1px solid #222',
                padding: '12px 0',
            }}
        >
            <div className="max-w-7xl mx-auto px-6">
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                    {/* Phường / Xã */}
                    <select
                        className="field"
                        style={{ width: 'auto', minWidth: 180 }}
                        value={filters.district}
                        onChange={e => onChange({ ...filters, district: e.target.value })}
                        disabled={loading}
                    >
                        <option value="Tất Cả">Tất Cả Phường/Xã</option>
                        {wards.map(w => <option key={w} value={w}>{w}</option>)}
                    </select>

                    {/* Price range */}
                    <select
                        className="field"
                        style={{ width: 'auto', minWidth: 160 }}
                        value={filters.priceRange}
                        onChange={e => onChange({ ...filters, priceRange: e.target.value })}
                    >
                        {PRICE_RANGES.map(r => <option key={r.label} value={r.label}>{r.label}</option>)}
                    </select>

                    {/* Area min */}
                    <input
                        type="number"
                        placeholder="DT tối thiểu (m²)"
                        className="field"
                        style={{ width: 'auto', minWidth: 160 }}
                        value={filters.minArea}
                        onChange={e => onChange({ ...filters, minArea: e.target.value })}
                    />

                    {/* Reset */}
                    {(filters.district !== 'Tất Cả' || filters.priceRange !== 'Tất cả' || filters.minArea) && (
                        <button
                            onClick={() => onChange({ district: 'Tất Cả', priceRange: 'Tất cả', minArea: '' })}
                            style={{
                                background: 'none',
                                border: '1px solid #444',
                                color: 'var(--cream-dim)',
                                fontSize: 12,
                                padding: '10px 16px',
                                cursor: 'pointer',
                                letterSpacing: '0.06em',
                                textTransform: 'uppercase',
                            }}
                        >
                            ✕ Xoá lọc
                        </button>
                    )}

                    {/* Result count */}
                    <span style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--cream-dim)' }}>
                        <span style={{ color: 'var(--gold)', fontWeight: 700 }}>{total}</span> bất động sản
                    </span>
                </div>
            </div>
        </div>
    )
}

export { PRICE_RANGES }
