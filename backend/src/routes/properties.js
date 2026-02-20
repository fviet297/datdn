const express = require('express')
const fs = require('fs')
const path = require('path')

const router = express.Router()
const DATA_FILE = path.join(__dirname, '../data/properties.json')

const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))

// GET /api/properties — filter by district, price, area
router.get('/', (req, res) => {
  const { district, minPrice, maxPrice, minArea, maxArea } = req.query

  let result = readData()

  if (district) result = result.filter(p => p.district === district)
  if (minPrice) result = result.filter(p => p.price >= Number(minPrice))
  if (maxPrice) result = result.filter(p => p.price <= Number(maxPrice))
  if (minArea) result = result.filter(p => p.area >= Number(minArea))
  if (maxArea) result = result.filter(p => p.area <= Number(maxArea))

  res.json({ success: true, data: result, total: result.length })
})

// GET /api/properties/:id
router.get('/:id', (req, res) => {
  const property = readData().find(p => p.id === Number(req.params.id))
  if (!property)
    return res.status(404).json({ success: false, message: 'Không tìm thấy bất động sản' })
  res.json({ success: true, data: property })
})

module.exports = router
