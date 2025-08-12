const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto'); // Módulo nativo de Node.js para generar tokens
const { sendVerificationEmail } = require('../utils/emailService');

// @desc    Registrar un nuevo usuario
// @route   POST /api/usuarios/register
exports.getPerfil = async (req, res) => {
  try {
    const [users] = await db.query("SELECT id, nombre, apellido, email, direccion FROM usuarios WHERE id = ?", [req.user.id]);
    if (users.length > 0) {
      res.json(users[0]);
    } else {
      res.status(404).json({ message: 'Usuario no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// @desc    Actualizar perfil de usuario
// @route   PUT /api/usuarios/perfil
exports.updatePerfil = async (req, res) => {
  const { nombre, apellido, direccion } = req.body;
  try {
    const sql = "UPDATE usuarios SET nombre = ?, apellido = ?, direccion = ? WHERE id = ?";
    await db.query(sql, [nombre, apellido, direccion, req.user.id]);
    res.json({ message: 'Perfil actualizado con éxito' });
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// @desc    Cambiar contraseña
// @route   PUT /api/usuarios/cambiar-password
exports.changePassword = async (req, res) => {
    const { oldPassword, newPassword } = req.body;
    try {
        const [users] = await db.query("SELECT password_hash FROM usuarios WHERE id = ?", [req.user.id]);
        const user = users[0];

        if (user && (await bcrypt.compare(oldPassword, user.password_hash))) {
            const salt = await bcrypt.genSalt(10);
            const newPasswordHash = await bcrypt.hash(newPassword, salt);
            await db.query("UPDATE usuarios SET password_hash = ? WHERE id = ?", [newPasswordHash, req.user.id]);
            res.json({ message: 'Contraseña actualizada con éxito' });
        } else {
            res.status(401).json({ message: 'La contraseña antigua es incorrecta' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error del servidor' });
    }
};

exports.register = async (req, res) => {
  const { nombre, apellido, email, password } = req.body;

  try {
    const [userExists] = await db.query("SELECT email FROM usuarios WHERE email = ?", [email]);
    if (userExists.length > 0) {
      return res.status(400).json({ message: 'El usuario ya existe' });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    // Generar un token de verificación
    const verificationToken = crypto.randomBytes(32).toString('hex');

    const sql = "INSERT INTO usuarios (nombre, apellido, email, password_hash, token_verificacion) VALUES (?, ?, ?, ?, ?)";
    await db.query(sql, [nombre, apellido, email, password_hash, verificationToken]);

    // Enviar el correo de verificación
    await sendVerificationEmail(email, verificationToken);
    
    res.status(201).json({ message: 'Registro exitoso. Por favor, revisa tu correo para verificar tu cuenta.' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// @desc    Autenticar un usuario y obtener token
// @route   POST /api/usuarios/login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Verificar si el email existe
    const [users] = await db.query("SELECT * FROM usuarios WHERE email = ?", [email]);
    const user = users[0];
    if (user && !user.verificado) {
      return res.status(401).json({ message: 'Por favor, verifica tu correo antes de iniciar sesión.' });
    }
    
    if (user && (await bcrypt.compare(password, user.password_hash))) {
      // Si el usuario y la contraseña son correctos, generamos un token
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
        expiresIn: '30d', // El token expira en 30 días
      });
      
      
      res.json({
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        token: token,
      });
    } else {
      res.status(401).json({ message: 'Email o contraseña inválidos' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

exports.verifyEmail = async (req, res) => {
  const { token } = req.params;
  try {
    const sql = "UPDATE usuarios SET verificado = TRUE, token_verificacion = NULL WHERE token_verificacion = ?";
    const [result] = await db.query(sql, [token]);

    if (result.affectedRows === 0) {
      return res.status(400).json({ message: 'Token de verificación inválido o ya utilizado.' });
    }
    res.json({ message: '¡Correo verificado con éxito!' });
  } catch (error) {
    res.status(500).json({ message: 'Error del servidor' });
  }
};