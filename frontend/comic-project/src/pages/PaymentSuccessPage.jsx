import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const PaymentSuccessPage = () => {
  return (
    <div className="text-center p-8">
      <CheckCircle size={80} className="mx-auto text-green-500 mb-4" />
      <h1 className="text-3xl font-bold text-green-500 mb-4">¡Pago Exitoso!</h1>
      <p className="text-lg dark:text-gray-300 mb-6">Gracias por tu compra. Hemos recibido tu pago y tu pedido está siendo procesado.</p>
      <Link to="/perfil" className="bg-cyan-600 text-white px-6 py-3 rounded-lg hover:bg-cyan-700">
        Ver Mis Pedidos
      </Link>
    </div>
  );
};

export default PaymentSuccessPage;