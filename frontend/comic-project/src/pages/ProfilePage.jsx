import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
// import apiClient from '../api/apiClient'; // Ya no es necesario aquí

// Importa los nuevos componentes
import ProfileDetails from '../components/profile/ProfileDetails';
import OrderHistory from '../components/profile/OrderHistory';
import ChangePassword from '../components/profile/ChangePassword';

const ProfilePage = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('details'); // 'details', 'orders', 'password'

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Menú Lateral */}
      <aside className="w-full md:w-1/4">
        <h2 className="text-2xl font-bold mb-4 dark:text-white">Mi Cuenta</h2>
        <nav className="flex flex-col space-y-2">
          <button onClick={() => setActiveTab('details')} className={`text-left p-3 rounded ${activeTab === 'details' ? 'bg-cyan-600 text-white' : 'dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>Mis Datos</button>
          <button onClick={() => setActiveTab('orders')} className={`text-left p-3 rounded ${activeTab === 'orders' ? 'bg-cyan-600 text-white' : 'dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>Mis Compras</button>
          <button onClick={() => setActiveTab('password')} className={`text-left p-3 rounded ${activeTab === 'password' ? 'bg-cyan-600 text-white' : 'dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'}`}>Cambiar Contraseña</button>
          <button onClick={logout} className="text-left p-3 rounded text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20">Cerrar Sesión</button>
        </nav>
      </aside>

      {/* Contenido Principal */}
      <main className="w-full md:w-3/4">
        {/* Renderizado condicional de los componentes */}
        {activeTab === 'details' && <ProfileDetails />}
        {activeTab === 'orders' && <OrderHistory />}
        {activeTab === 'password' && <ChangePassword />}
      </main>
    </div>
  );
};

export default ProfilePage;