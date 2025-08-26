import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { Trash2 } from 'lucide-react';

const CartPage = () => {
  const { cartItems, removeFromCart } = useContext(CartContext);

  const total = cartItems.reduce((acc, item) => acc + item.quantity * item.precio, 0);

  if (cartItems.length === 0) {
    return (
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Tu Carrito está Vacío</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-6">Parece que no has añadido nada aún. ¡Explora nuestro catálogo!</p>
        <Link to="/" className="bg-cyan-600 text-white px-6 py-3 rounded-lg hover:bg-cyan-700 transition-colors">
          Volver al Inicio
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">Tu Carrito</h1>
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
            <div className="flex items-center space-x-4">
              <img src={item.imagen_url || 'https://via.placeholder.com/100x150'} alt={item.titulo} className="w-16 h-24 object-cover rounded" />
              <div>
                <h2 className="font-bold text-lg text-gray-900 dark:text-white">{item.titulo}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Cantidad: {item.quantity}</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <p className="font-semibold text-lg text-cyan-500">${(item.precio * item.quantity).toFixed(2)}</p>
              <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow text-right">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Total: <span className="text-cyan-500">${total.toFixed(2)}</span>
        </h2>
        <Link 
          to="/checkout"
          className="mt-4 inline-block bg-cyan-600 text-white px-8 py-3 rounded-lg hover:bg-cyan-700 transition-colors w-full md:w-auto text-center"
        >
          Proceder al Pago
        </Link>
      </div>
    </div>
  );
};

export default CartPage;
