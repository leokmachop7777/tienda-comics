const mysql = require('mysql2');
require('dotenv').config(); // Carga las variables de entorno del archivo .env

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Exportamos la promesa del pool para poder usar async/await
module.exports = pool.promise();