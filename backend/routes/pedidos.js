const express = require('express');
const router = express.Router();
const { getMisPedidos } = require('../controllers/pedidoController');
const { protect } = require('../middleware/auth'); // Reusaremos el middleware

router.get('/mis-pedidos', protect, getMisPedidos);

module.exports = router;