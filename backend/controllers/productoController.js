const db = require('../config/db');

// @desc    Obtener todos los productos con filtros y paginación
// @route   GET /api/productos
exports.getProductos = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    // --- Lógica de Filtros ---
    const { tipo, editorial_id, q } = req.query; // Añadimos 'q'
    let whereClauses = [];
    let params = [];

    if (tipo) {
      whereClauses.push("tipo = ?");
      params.push(tipo);
    }
    if (editorial_id) {
      whereClauses.push("editorial_id = ?");
      params.push(editorial_id);
    }
    // Nuevo: Filtro de búsqueda por título
    if (q) {
      whereClauses.push("titulo LIKE ?");
      params.push(`%${q}%`);
    }

    const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';

    // --- Consulta para obtener el total de productos (para la paginación) ---
    const countSql = `SELECT COUNT(*) as total FROM productos ${whereSql}`;
    const [totalRows] = await db.query(countSql, params);
    const totalProducts = totalRows[0].total;
    const totalPages = Math.ceil(totalProducts / limit);

    // --- Consulta para obtener los productos de la página actual ---
    const productsSql = `SELECT * FROM productos ${whereSql} ORDER BY fecha_publicacion DESC LIMIT ? OFFSET ?`;
    const [productos] = await db.query(productsSql, [...params, limit, offset]);

    res.json({
      productos,
      currentPage: page,
      totalPages,
      totalProducts,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

// @desc    Obtener un producto por su ID
// @route   GET /api/productos/:id
exports.getProductoById = async (req, res) => {
  try {
    const [productos] = await db.query("SELECT * FROM productos WHERE id = ?", [req.params.id]);

    if (productos.length > 0) {
      res.json(productos[0]);
    } else {
      res.status(404).json({ message: 'Producto no encontrado' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error del servidor' });
  }
};

