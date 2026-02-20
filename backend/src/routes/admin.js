const express = require('express')
const fs = require('fs')
const path = require('path')
const multer = require('multer')

const router = express.Router()
const DATA_FILE = path.join(__dirname, '../data/properties.json')
const UPLOAD_DIR = path.join(__dirname, '../../uploads')

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true })

// Multer config — store to disk with original extension
const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
    filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname)
        const name = `img_${Date.now()}_${Math.random().toString(36).slice(2, 8)}${ext}`
        cb(null, name)
    },
})
const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
    fileFilter: (_req, file, cb) => {
        if (file.mimetype.startsWith('image/')) cb(null, true)
        else cb(new Error('Only image files allowed'))
    },
})

const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))
const writeData = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8')

// POST /api/admin/upload — upload 1 or more images
router.post('/upload', upload.array('images', 10), (req, res) => {
    if (!req.files || req.files.length === 0)
        return res.status(400).json({ success: false, message: 'No files uploaded' })

    const urls = req.files.map(f => `/uploads/${f.filename}`)
    res.json({ success: true, urls })
})

// DELETE /api/admin/upload — remove a file by filename
router.delete('/upload/:filename', (req, res) => {
    const filePath = path.join(UPLOAD_DIR, req.params.filename)
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath)
    res.json({ success: true })
})

// GET /api/admin/properties
router.get('/properties', (_req, res) => {
    res.json({ success: true, data: readData() })
})

// POST /api/admin/properties — create
router.post('/properties', (req, res) => {
    const data = readData()
    const maxId = data.reduce((m, p) => Math.max(m, p.id), 0)
    const body = req.body

    if (!body.title || !body.price || !body.area)
        return res.status(400).json({ success: false, message: 'Thiếu: title, price, area' })

    const property = {
        id: maxId + 1,
        title: body.title,
        slug: body.title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-'),
        district: body.district || '',
        address: body.address || '',
        location: { lat: Number(body.lat || 16.047), lng: Number(body.lng || 108.206) },
        price: Number(body.price),
        area: Number(body.area),
        width: Number(body.width || 0),
        length: Number(body.length || 0),
        direction: body.direction || '',
        legalStatus: body.legalStatus || 'Sổ đỏ chính chủ',
        status: body.status || 'available',
        images: Array.isArray(body.images) ? body.images : (body.images ? [body.images] : []),
        features: Array.isArray(body.features) ? body.features : (body.features ? body.features.split('\n').filter(Boolean) : []),
        description: body.description || '',
        pricePerSqm: Math.round(Number(body.price) / Number(body.area)),
    }

    data.push(property)
    writeData(data)
    res.status(201).json({ success: true, data: property })
})

// PUT /api/admin/properties/:id — update
router.put('/properties/:id', (req, res) => {
    const data = readData()
    const idx = data.findIndex(p => p.id === Number(req.params.id))
    if (idx === -1) return res.status(404).json({ success: false, message: 'Không tìm thấy' })

    const body = req.body
    const prev = data[idx]

    const updated = {
        id: prev.id,
        title: body.title ?? prev.title,
        slug: prev.slug,
        district: body.district ?? prev.district,
        address: body.address ?? prev.address,
        location: {
            lat: Number(body.lat ?? prev.location.lat),
            lng: Number(body.lng ?? prev.location.lng),
        },
        price: Number(body.price ?? prev.price),
        area: Number(body.area ?? prev.area),
        width: Number(body.width ?? prev.width),
        length: Number(body.length ?? prev.length),
        direction: body.direction ?? prev.direction,
        legalStatus: body.legalStatus ?? prev.legalStatus,
        status: body.status ?? prev.status,
        images: Array.isArray(body.images) ? body.images : prev.images,
        features: Array.isArray(body.features) ? body.features : (body.features ? body.features.split('\n').filter(Boolean) : prev.features),
        description: body.description ?? prev.description,
    }
    updated.pricePerSqm = Math.round(updated.price / updated.area)

    data[idx] = updated
    writeData(data)
    res.json({ success: true, data: updated })
})

// DELETE /api/admin/properties/:id
router.delete('/properties/:id', (req, res) => {
    const data = readData()
    const idx = data.findIndex(p => p.id === Number(req.params.id))
    if (idx === -1) return res.status(404).json({ success: false, message: 'Không tìm thấy' })

    data.splice(idx, 1)
    writeData(data)
    res.json({ success: true, message: 'Đã xoá thành công' })
})

module.exports = router
