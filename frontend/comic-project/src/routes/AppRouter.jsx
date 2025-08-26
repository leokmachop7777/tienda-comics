import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import LoginPage from '../pages/LoginPage';
import CartPage from '../pages/CartPage';
import RegisterPage from '../pages/RegisterPage';
import ProfilePage from '../pages/ProfilePage';
import VerifyEmailPage from '../pages/VerifyEmailPage'; 
import NovedadesPage from '../pages/NovedadesPage';
import MangasPage from '../pages/MangasPage';
import ComicsPage from '../pages/ComicsPage';
import EditorialesPage from '../pages/EditorialesPage';
import EditorialDetailPage from '../pages/EditorialDetailPage';
import SearchResultsPage from '../pages/SearchResultsPage'; 
import CheckoutPage from '../pages/CheckoutPage';
import PaymentSuccessPage from '../pages/PaymentSuccessPage';


const AppRouter = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-900">
        <Navbar />
        
        {/* Agregado pt-20 para dejar espacio debajo del navbar */}
        <main className="flex-grow container mx-auto px-4 pt-20 pb-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/cart" element={<CartPage />} /> 
            <Route path="/perfil" element={<ProfilePage />} />
            <Route path="/verify-email" element={<VerifyEmailPage />} /> 
            <Route path="/novedades" element={<NovedadesPage />} />
            <Route path="/mangas" element={<MangasPage />} />
            <Route path="/comics" element={<ComicsPage />} />
            <Route path="/editoriales" element={<EditorialesPage />} />
            <Route path="/editoriales/:id" element={<EditorialDetailPage />} />
            <Route path="/search" element={<SearchResultsPage />} /> 
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/payment-success" element={<PaymentSuccessPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default AppRouter;
