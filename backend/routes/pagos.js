const express = require('express');
const router = express.Router();
const { crearOrden, recibirWebhook } = require('../controllers/pagoController');
const { protect } = require('../middleware/auth');

router.post('/crear-orden', protect, crearOrden);
router.post('/webhook', recibirWebhook);

module.exports = router;
