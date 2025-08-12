import { createContext, useState, useEffect } from 'react';
import apiClient from '../api/apiClient';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true); // Siempre empieza cargando

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          // Si hay token, lo usamos para configurar axios y obtener el perfil
          apiClient.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
          const { data } = await apiClient.get('/usuarios/perfil');
          
          // Si todo sale bien, establecemos el estado de autenticación
          setUser(data);
          setIsAuthenticated(true);
          setToken(storedToken);

        } catch (error) {
          // Si el token es inválido o expiró, limpiamos todo
          console.error('Token inválido o sesión expirada:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('userData'); // Limpieza adicional por si acaso
          delete apiClient.defaults.headers.common['Authorization'];
          setToken(null);
          setUser(null);
          setIsAuthenticated(false);
        }
      }
      // Haya o no token, la carga inicial ha terminado
      setIsLoading(false);
    };

    initializeAuth();
  }, []); // Este efecto se ejecuta solo una vez al montar el componente

  const login = (userData, userToken) => {
    localStorage.setItem('token', userToken);
    localStorage.setItem('userData', JSON.stringify(userData)); // Guardamos para referencia
    apiClient.defaults.headers.common['Authorization'] = `Bearer ${userToken}`;
    
    setToken(userToken);
    setUser(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userData');
    delete apiClient.defaults.headers.common['Authorization'];
    
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ 
      isAuthenticated, 
      user, 
      login, 
      logout,
      isLoading,
      token
    }}>
      {children}
    </AuthContext.Provider>
  );
};
