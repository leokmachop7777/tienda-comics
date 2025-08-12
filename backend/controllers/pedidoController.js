const db = require('../config/db');

// @desc    Obtener los pedidos del usuario logueado
// @route   GET /api/pedidos/mis-pedidos
exports.getMisPedidos = async (req, res) => {
  try {
    // El ID del usuario viene del middleware de autenticación
    const [pedidos] = await db.query(
      `SELECT p.id, p.fecha_pedido, p.estado, p.total, 
              GROUP_CONCAT(pi.titulo SEPARATOR ', ') AS productos
       FROM pedidos p
       JOIN (SELECT pi.pedido_id, pr.titulo FROM pedidos_items pi JOIN productos pr ON pi.producto_id = pr.id) AS pi 
            ON p.id = pi.pedido_id
       WHERE p.usuario_id = ?
       GROUP BY p.id
       ORDER BY p.fecha_pedido DESC`,
      [req.user.id]
    );
    res.json(pedidos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};