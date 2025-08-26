const { Preference, Payment } = require('mercadopago');
const client = require('../config/mercadopago'); 
const db = require('../config/db');

// Crear una orden de pago
exports.crearOrden = async (req, res) => {
  try {
    const { cartItems, userId } = req.body;

    // Transformar items al formato que Mercado Pago requiere
    const items = cartItems.map(item => ({
      title: item.titulo,
      unit_price: parseFloat(item.precio),
      quantity: item.quantity,
      currency_id: 'ARS',
    }));

    const body = {
      items,
      payer: {
        email: 'test_user_5842296439182019739@testuser.com', // email de prueba
      },
      back_urls: {
        success: 'http://localhost:5173/payment-success',  // frontend local
        failure: 'http://localhost:5173/payment-failure',
        pending: '',
      },
      auto_return: null, // desactivamos redirección automática para localhost
      notification_url: process.env.WEBHOOK_URL, // URL de Ngrok para webhook
      metadata: {
        user_id: userId
      },
    };

    const preference = new Preference(client);
    const result = await preference.create({ body });

    res.json({ id: result.id, init_point: result.init_point });

  } catch (error) {
    console.error(error);
    res.status(500).send('Error al crear la orden de pago');
  }
};

// Recibir notificaciones de Mercado Pago (Webhook)
exports.recibirWebhook = async (req, res) => {
  const event = req.body; // usar body en lugar de query

  try {
    if (event.type === 'payment') {
      const payment = new Payment(client);
      const paymentDataResponse = await payment.get({ id: event['data.id'] });
      const paymentData = paymentDataResponse.response || paymentDataResponse;

      if (paymentData.status === 'approved') {
        const { additional_info, metadata } = paymentData;
        const items = additional_info.items;
        const userId = metadata.user_id;

        // Crear pedido en la base de datos (incluyendo fecha_pedido)
        const pedidoSql = `
          INSERT INTO pedidos (usuario_id, fecha_pedido, estado, total) 
          VALUES (?, NOW(), ?, ?)
        `;
        const [pedidoResult] = await db.query(pedidoSql, [userId, 'pagado', paymentData.transaction_amount]);
        const pedidoId = pedidoResult.insertId;

        // Crear items del pedido
        for (const item of items) {
          const itemSql = 'INSERT INTO pedidos_items (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)';
          const productoId = 1; // temporal para pruebas
          await db.query(itemSql, [pedidoId, productoId, item.quantity, item.unit_price]);
        }

        console.log(`Pedido #${pedidoId} creado exitosamente para el usuario ${userId}`);
      }
    }

    res.sendStatus(200); // responder a Mercado Pago
  } catch (error) {
    console.error('Error en webhook:', error);
    res.sendStatus(500);
  }
};
