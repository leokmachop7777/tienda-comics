import { useState, useEffect } from 'react';
import apiClient from '../../api/apiClient';

const ProfileDetails = () => {
  const [formData, setFormData] = useState({ nombre: '', apellido: '', email: '', direccion: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await apiClient.get('/usuarios/perfil');
        setFormData({
          nombre: data.nombre,
          apellido: data.apellido,
          email: data.email,
          direccion: data.direccion || ''
        });
      } catch (error) {
        console.error('Error al cargar el perfil', error);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiClient.put('/usuarios/perfil', {
        nombre: formData.nombre,
        apellido: formData.apellido,
        direccion: formData.direccion
      });
      setMessage({ type: 'success', text: '¡Perfil actualizado con éxito!' });
    } catch (error) {
      setMessage({ type: 'error', text: 'No se pudo actualizar el perfil.' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md space-y-4">
      <h3 className="text-xl font-bold dark:text-white">Mis Datos</h3>
      {message && (
        <p className={`${message.type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white p-3 rounded`}>{message.text}</p>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nombre</label>
        <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Apellido</label>
        <input type="text" name="apellido" value={formData.apellido} onChange={handleChange} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email (no se puede cambiar)</label>
        <input type="email" name="email" value={formData.email} className="mt-1 block w-full p-2 border rounded bg-gray-200 dark:bg-gray-600 dark:border-gray-500" readOnly />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Dirección</label>
        <input type="text" name="direccion" value={formData.direccion} onChange={handleChange} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600" />
      </div>
      <button type="submit" className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700">Guardar Cambios</button>
    </form>
  );
};

export default ProfileDetails;