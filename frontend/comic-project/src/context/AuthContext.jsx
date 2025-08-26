import { createContext, useState, useEffect } from 'react';
import apiClient from '../api/apiClient';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true); 

  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('token');
      if (storedToken) {
        try {
          apiClient.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
          const { data } = await apiClient.get('/usuarios/perfil');
          
          setUser(data);
          setIsAuthenticated(true);
          setToken(storedToken);

        } catch (error) {
          console.error('Token inválido o sesión expirada:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('userData'); 
          delete apiClient.defaults.headers.common['Authorization'];
          setToken(null);
          setUser(null);
          setIsAuthenticated(false);
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []); 
  const login = (userData, userToken) => {
    localStorage.setItem('token', userToken);
    localStorage.setItem('userData', JSON.stringify(userData)); 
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
