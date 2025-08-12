import { useState, useEffect } from 'react';
import apiClient from '../../api/apiClient';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await apiClient.get('/pedidos/mis-pedidos');
        setOrders(data);
      } catch (error) {
        console.error('Error al cargar los pedidos', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <p className="dark:text-white">Cargando historial...</p>;

  return (
    <div className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md space-y-4">
      <h3 className="text-xl font-bold dark:text-white">Mis Compras</h3>
      {orders.length === 0 ? (
        <p className="dark:text-gray-400">Aún no has realizado ninguna compra.</p>
      ) : (
        <div className="space-y-4">
          {orders.map(order => (
            <div key={order.id} className="p-4 border rounded-lg dark:border-gray-700">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold dark:text-white">Pedido #{order.id}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">{new Date(order.fecha_pedido).toLocaleDateString()}</span>
              </div>
              <p className="text-sm dark:text-gray-300"><span className="font-semibold">Estado:</span> {order.estado}</p>
              <p className="text-sm dark:text-gray-300"><span className="font-semibold">Total:</span> ${order.total}</p>
              <p className="text-sm dark:text-gray-300"><span className="font-semibold">Productos:</span> {order.productos}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;