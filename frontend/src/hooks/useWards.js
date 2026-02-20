import { useState, useEffect } from 'react'

const CACHE_KEY = 'wards_province_48'

export default function useWards() {
    const [wards, setWards] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Return cached data if available (avoid repeated API calls)
        const cached = sessionStorage.getItem(CACHE_KEY)
        if (cached) {
            setWards(JSON.parse(cached))
            setLoading(false)
            return
        }

        fetch('https://provinces.open-api.vn/api/v2/w/?province=48')
            .then(r => r.json())
            .then(data => {
                const names = data.map(w => w.name)
                sessionStorage.setItem(CACHE_KEY, JSON.stringify(names))
                setWards(names)
            })
            .catch(() => {
                // Fallback to a minimal list if API fails
                setWards([
                    'Phường Ngũ Hành Sơn', 'Phường Sơn Trà', 'Phường Hải Châu',
                    'Phường Cẩm Lệ', 'Phường Liên Chiểu', 'Xã Hòa Vang',
                ])
            })
            .finally(() => setLoading(false))
    }, [])

    return { wards, loading }
}
