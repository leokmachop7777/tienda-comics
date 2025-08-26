import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import apiClient from '../api/apiClient';

const CheckoutPage = () => {
  const { cartItems, cartTotal } = useContext(CartContext);
  const { user } = useContext(AuthContext);

  const handleCheckout = async () => {
    try {
      const { data } = await apiClient.post('/pagos/crear-orden', { 
        cartItems: cartItems,
        userId: user.id
      });
      // Redirigir al usuario al checkout de Mercado Pago
      window.location.href = data.init_point;
    } catch (error) {
      console.error('Error al procesar el pago', error);
      alert('Hubo un error al intentar procesar el pago. Intenta de nuevo.');
    }
  };

  return (
    <div className="container mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Resumen de Compra</h1>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-4">
        {cartItems.map(item => (
          <div key={item.id} className="flex justify-between items-center">
            <span className="dark:text-gray-300">{item.titulo} (x{item.quantity})</span>
            <span className="font-semibold dark:text-white">${(item.precio * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <hr className="dark:border-gray-700" />
        <div className="flex justify-between items-center text-xl font-bold">
          <span className="dark:text-white">Total</span>
          <span className="text-cyan-500">${cartTotal.toFixed(2)}</span>
        </div>
      </div>
      <button 
        onClick={handleCheckout} 
        className="mt-6 w-full bg-cyan-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-cyan-700 transition-colors"
      >
        Pagar con Mercado Pago
      </button>
    </div>
  );
};

export default CheckoutPage;