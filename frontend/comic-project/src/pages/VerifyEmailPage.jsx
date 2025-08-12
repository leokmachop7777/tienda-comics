import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import apiClient from '../api/apiClient';

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState('Verificando tu cuenta...');
  const [error, setError] = useState(false);

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      setMessage('No se encontró un token de verificación.');
      setError(true);
      return;
    }

    const verifyToken = async () => {
      try {
        const { data } = await apiClient.get(`/usuarios/verify/${token}`);
        setMessage(data.message);
        setError(false);
      } catch (err) {
        setMessage(err.response?.data?.message || 'Ocurrió un error al verificar tu cuenta.');
        setError(true);
      }
    };
    verifyToken();
  }, [searchParams]);

  return (
    <div className="text-center p-8">
      <h1 className={`text-3xl font-bold mb-4 ${error ? 'text-red-500' : 'text-green-500'}`}>
        {message}
      </h1>
      {!error && (
        <Link to="/login" className="bg-cyan-600 text-white px-6 py-3 rounded-lg hover:bg-cyan-700">
          Ir a Iniciar Sesión
        </Link>
      )}
    </div>
  );
};

export default VerifyEmailPage;