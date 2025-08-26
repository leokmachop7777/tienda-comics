const express = require('express');
const router = express.Router();
const { getMisPedidos } = require('../controllers/pedidoController');
const { protect } = require('../middleware/auth'); 

router.get('/mis-pedidos', protect, getMisPedidos);

module.exports = router;