const express = require('express');
const router = express.Router();
const { register, login, getPerfil, updatePerfil, changePassword, verifyEmail } = require('../controllers/usuarioController');
const { protect } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);

// Rutas de Perfil
router.get('/perfil', protect, getPerfil);
router.put('/perfil', protect, updatePerfil);
router.put('/cambiar-password', protect, changePassword);
router.get('/verify/:token', verifyEmail); 


module.exports = router;