import { useContext } from 'react';
import { ShoppingCart } from 'lucide-react';
import { CartContext } from '../context/CartContext'; // Importa el contexto

const ProductoCard = ({ producto }) => {
  const { addToCart } = useContext(CartContext); // Usa el contexto
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden group transition-transform duration-300 hover:-translate-y-2">
      <div className="relative">
        <img 
          src={producto.imagen_url || 'https://via.placeholder.com/400x600.png?text=No+Image'} 
          alt={producto.titulo} 
          className="w-full h-80 object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 dark:text-white truncate">{producto.titulo}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Editorial</p>
        <div className="flex justify-between items-center">
          <p className="text-xl font-semibold text-cyan-500">${producto.precio}</p>
          {/* Al hacer clic, llama a la función addToCart con el producto */}
          <button 
            onClick={() => addToCart(producto)}
            className="bg-slate-700 text-white p-2 rounded-full hover:bg-cyan-600 transition-colors"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductoCard;