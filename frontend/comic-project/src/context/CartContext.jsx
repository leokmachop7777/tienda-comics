import { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

// --- Funciones Auxiliares (sin cambios) ---

const getCartKey = (userId) => (userId ? `cart_${userId}` : 'cart_guest');

const loadCartFromStorage = (userId) => {
  try {
    const cartKey = getCartKey(userId);
    const savedCart = localStorage.getItem(cartKey);
    if (!savedCart) return [];
    
    const parsedCart = JSON.parse(savedCart);
    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    console.error('Error al cargar el carrito:', error);
    return [];
  }
};

const mergeCarts = (userCart, guestCart) => {
  const combined = [...userCart];
  guestCart.forEach(guestItem => {
    const existingItem = combined.find(item => item.id === guestItem.id);
    if (existingItem) {
      existingItem.quantity += guestItem.quantity;
    } else {
      combined.push(guestItem);
    }
  });
  return combined;
};


// --- Componente Principal del Provider ---

export const CartProvider = ({ children }) => {
  const { user, isAuthenticated, isLoading } = useContext(AuthContext);
  const [cartItems, setCartItems] = useState([]);
  // NUEVO: Bandera de estado para controlar la carga inicial del carrito.
  const [isCartLoaded, setIsCartLoaded] = useState(false);

  // EFECTO 1: Cargar y migrar el carrito cuando el estado de autenticación se resuelve.
  useEffect(() => {
    if (isLoading) {
      return;
    }

    if (isAuthenticated && user) {
      const userCart = loadCartFromStorage(user.id);
      const guestCart = loadCartFromStorage(null);

      if (guestCart.length > 0) {
        const combinedCart = mergeCarts(userCart, guestCart);
        setCartItems(combinedCart);
        localStorage.removeItem(getCartKey(null));
      } else {
        setCartItems(userCart);
      }
    } else {
      setCartItems(loadCartFromStorage(null));
    }
    
    // Marcamos que la carga inicial del carrito ha finalizado.
    setIsCartLoaded(true);

  }, [isAuthenticated, user, isLoading]);


  // EFECTO 2: Guardar el carrito en localStorage cada vez que cambie.
  useEffect(() => {
    // CORRECCIÓN: No guardar nada si el carrito aún no ha sido cargado desde el storage.
    // Esto previene que se borre el carrito al recargar la página.
    if (!isCartLoaded) {
      return;
    }
    try {
      const cartKey = getCartKey(user?.id);
      localStorage.setItem(cartKey, JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error al guardar el carrito:', error);
    }
  }, [cartItems, user, isCartLoaded]); // Depende de isCartLoaded para la guarda inicial.


  // --- Funciones para manipular el carrito (sin cambios) ---

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const itemExists = prevItems.find(item => item.id === product.id);
      if (itemExists) {
        return prevItems.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };
  
  const clearCart = () => {
    setCartItems([]);
  };

  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  const cartTotal = cartItems.reduce((total, item) => {
    return total + (Number(item.precio) || 0) * item.quantity;
  }, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, 
      addToCart, 
      removeFromCart,
      clearCart,
      cartItemCount,
      cartTotal,
    }}>
      {children}
    </CartContext.Provider>
  );
};
