import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/apiClient';
import ProductoCard from '../components/ProductoCard';
import { ArrowDown, Truck, ShieldCheck, Star } from 'lucide-react';
import heroImage from '../assets/images/LP.webp';

// --- Sección principal (Hero) ---
const HeroSection = () => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center text-center text-white overflow-hidden">
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>

      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 w-full max-w-7xl px-4">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-lg">
          Tu Universo de Cómics y Mangas
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-300 drop-shadow-md max-w-2xl mx-auto">
          Las últimas novedades de tus editoriales favoritas, directo a tu puerta.
        </p>
        <div className="mt-8 flex justify-center">
          <a
            href="#featured-products"
            className="inline-flex items-center justify-center px-8 py-4 bg-cyan-600 border border-transparent rounded-md font-semibold text-white hover:bg-cyan-700 transition-transform duration-200 ease-in-out hover:scale-105"
          >
            Explorar Catálogo
            <ArrowDown className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>
    </div>
  );
};

// --- Productos destacados ---
const FeaturedProductsSection = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        // Hacemos la petición pidiendo solo la primera página y un límite de 5
        const { data } = await apiClient.get('/productos', {
          params: {
            page: 1,
            limit: 5,
          }
        });
        // CORRECCIÓN: Accedemos a la propiedad 'productos' del objeto de respuesta
        setProductos(data.productos);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchProductos();
  }, []);

  return (
    <section id="featured-products" className="py-16 sm:py-24 bg-gray-100 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          Productos Destacados
        </h2>
        {loading ? (
          <p className="text-center dark:text-gray-400">Cargando...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {productos.map((producto) => (
              <ProductoCard key={producto.id} producto={producto} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

// --- Propuestas de valor ---
const ValuePropsSection = () => {
  const features = [
    { icon: <Truck />, title: 'Envíos a todo el País', description: 'Recibe tus cómics y mangas donde estés.' },
    { icon: <ShieldCheck />, title: 'Pagos Seguros', description: 'Compra con confianza usando Mercado Pago.' },
    { icon: <Star />, title: 'Calidad Garantizada', description: 'Productos nuevos y en perfecto estado.' },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-400 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{feature.title}</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- HomePage ---
const HomePage = () => {
  return (
    <>
      {/* CORRECCIÓN: El margen negativo ahora coincide con el padding del MainLayout (pt-20 -> -mt-20) */}
      <div className="-mt-20">
        <HeroSection />
      </div>

      <FeaturedProductsSection />
      <ValuePropsSection />
    </>
  );
};

export default HomePage;
