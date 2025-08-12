const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const db = require('./config/db');

// Importar rutas
const usuarioRoutes = require('./routes/usuarios');
const productoRoutes = require('./routes/productos');
const pedidoRoutes = require('./routes/pedidos');

// Cargar variables de entorno
dotenv.config();

// Inicializar Express
const app = express();

// Middlewares
app.use(cors()); 
app.use(express.json()); 

// Rutas de la API
app.get('/api', (req, res) => {
  res.send('API de Tienda Comics funcionando...');
});
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/pedidos', pedidoRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));