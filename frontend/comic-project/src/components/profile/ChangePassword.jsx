import { useState } from 'react';
import apiClient from '../../api/apiClient';

const ChangePassword = () => {
  const [passwords, setPasswords] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (passwords.newPassword !== passwords.confirmPassword) {
      setMessage({ type: 'error', text: 'Las nuevas contraseñas no coinciden.' });
      return;
    }

    try {
      await apiClient.put('/usuarios/cambiar-password', {
        oldPassword: passwords.oldPassword,
        newPassword: passwords.newPassword,
      });
      setMessage({ type: 'success', text: '¡Contraseña actualizada con éxito!' });
      setPasswords({ oldPassword: '', newPassword: '', confirmPassword: '' }); // Limpiar campos
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'No se pudo cambiar la contraseña.' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-md space-y-4">
      <h3 className="text-xl font-bold dark:text-white">Cambiar Contraseña</h3>
      {message && (
        <p className={`${message.type === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white p-3 rounded`}>{message.text}</p>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Contraseña Actual</label>
        <input type="password" name="oldPassword" value={passwords.oldPassword} onChange={handleChange} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600" required />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nueva Contraseña</label>
        <input type="password" name="newPassword" value={passwords.newPassword} onChange={handleChange} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600" required />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Confirmar Nueva Contraseña</label>
        <input type="password" name="confirmPassword" value={passwords.confirmPassword} onChange={handleChange} className="mt-1 block w-full p-2 border rounded bg-gray-50 dark:bg-gray-700 dark:border-gray-600" required />
      </div>
      <button type="submit" className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700">Actualizar Contraseña</button>
    </form>
  );
};

export default ChangePassword;