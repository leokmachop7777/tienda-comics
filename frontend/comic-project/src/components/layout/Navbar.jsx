import { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, User, LogOut, X } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';

const Navbar = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const { cartItemCount } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [scrollY, setScrollY] = useState(0);
  const isLandingPage = location.pathname === '/';

  // --- Estados para búsqueda ---
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);

    if (isLandingPage) {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isLandingPage]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${searchTerm}`);
      setSearchTerm('');
      setIsSearchOpen(false);
    }
  };

  // Determinar estilos
  const getNavbarStyles = () => {
    if (isLandingPage) {
      return scrollY > 50
        ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg'
        : 'bg-transparent';
    }
    return 'bg-slate-900 shadow-md';
  };

  const getLogoStyles = () => {
    if (isLandingPage && scrollY <= 50) {
      return 'text-white hover:text-cyan-300';
    }
    return 'text-cyan-400 hover:text-cyan-300';
  };

  const getMenuLinkStyles = () => {
    if (isLandingPage && scrollY <= 50) {
      return 'text-white/90 hover:text-white hover:bg-white/10 transition-all duration-200 px-4 py-2 rounded-lg';
    }
    return 'text-white hover:text-cyan-300 hover:bg-slate-800/90 transition-all duration-200 px-4 py-2 rounded-lg';
  };

  const getIconStyles = () => {
    if (isLandingPage && scrollY <= 50) {
      return 'text-white/90 hover:text-white transition-colors';
    }
    return 'text-white hover:text-cyan-400 transition-colors';
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${getNavbarStyles()}`}>
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between py-3">
          {/* Logo */}
          <Link
            to="/"
            className={`text-2xl font-bold transition-colors ${getLogoStyles()}`}
          >
            Comic<span className={isLandingPage && scrollY <= 50 ? 'text-white/80' : 'text-white'}>Store</span>
          </Link>

          {/* Centro: Menú o búsqueda */}
          <div className="flex-1 flex justify-center px-4">
            {isSearchOpen ? (
              <form onSubmit={handleSearchSubmit} className="w-full max-w-lg relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar cómics, mangas..."
                  className="w-full py-2 pl-10 pr-4 bg-slate-700/50 text-white rounded-full border border-slate-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  autoFocus
                />
                <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              </form>
            ) : (
              <div className="hidden md:flex space-x-1">
                <Link to="/novedades" className={getMenuLinkStyles()}>Novedades</Link>
                <Link to="/mangas" className={getMenuLinkStyles()}>Mangas</Link>
                <Link to="/comics" className={getMenuLinkStyles()}>Comics</Link>
                <Link to="/editoriales" className={getMenuLinkStyles()}>Editoriales</Link>
              </div>
            )}
          </div>

          {/* Controles derecho */}
          <div className="flex items-center gap-4">
            {/* Botón abrir/cerrar búsqueda */}
            <button onClick={() => setIsSearchOpen(!isSearchOpen)} className={getIconStyles()}>
              {isSearchOpen ? <X size={20} /> : <Search size={20} />}
            </button>

            {/* Carrito y Perfil */}
            <div className="flex items-center gap-2">
              <Link to="/cart" className={`relative ${getIconStyles()}`}>
                <ShoppingCart size={20} />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-cyan-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              {/* Perfil */}
              <div className="relative group">
                {isAuthenticated ? (
                  <>
                    <button className={getIconStyles()}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isLandingPage && scrollY <= 50
                          ? 'bg-white/20 backdrop-blur-sm'
                          : 'bg-slate-700'
                        }`}>
                        <User size={16} />
                      </div>
                    </button>
                    <div className="absolute right-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out bg-slate-800/95 backdrop-blur-sm rounded-lg shadow-lg w-48 z-50 overflow-hidden">
                      <div className="px-4 py-3 border-b border-slate-700 rounded-t-lg">
                        <p className="text-sm font-medium">Mi cuenta</p>
                      </div>
                      <Link
                        to="/perfil"
                        className="block px-4 py-3 text-sm text-white hover:bg-slate-700/50 transition-colors duration-200"
                      >
                        <div className="flex items-center">
                          <User size={14} className="mr-2" />
                          Mi perfil
                        </div>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-3 text-sm text-white hover:bg-slate-700/50 hover:text-red-400 transition-colors duration-200 rounded-b-lg"
                      >
                        <div className="flex items-center">
                          <LogOut size={14} className="mr-2" />
                          Cerrar sesión
                        </div>
                      </button>
                    </div>
                  </>
                ) : (
                  <Link to="/login" className={getIconStyles()}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isLandingPage && scrollY <= 50
                        ? 'bg-white/20 backdrop-blur-sm'
                        : 'bg-slate-700'
                      }`}>
                      <User size={16} />
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
