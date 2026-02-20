const express = require('express');

const router = express.Router();

// In-memory store for demo
const contacts = [];

// POST /api/contact
router.post('/', (req, res) => {
    const { name, phone, email, message, propertyId } = req.body;

    if (!name || !phone) {
        return res.status(400).json({ success: false, message: 'Vui lòng nhập họ tên và số điện thoại' });
    }

    const contact = {
        id: contacts.length + 1,
        name,
        phone,
        email: email || '',
        message: message || '',
        propertyId: propertyId || null,
        createdAt: new Date().toISOString(),
    };

    contacts.push(contact);

    console.log('📩 New contact:', contact);

    res.json({ success: true, message: 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong 24 giờ.' });
});

module.exports = router;
