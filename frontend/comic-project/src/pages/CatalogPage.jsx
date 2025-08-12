import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import apiClient from '../api/apiClient';
import ProductoCard from '../components/ProductoCard';
import Pagination from '../components/common/Pagination';

const CatalogPage = ({ title, filters = {} }) => {
  const [data, setData] = useState({ productos: [], totalPages: 1 });
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const location = useLocation(); // Para detectar cambios de página

  useEffect(() => {
    // Resetea a la página 1 cada vez que los filtros o la ruta cambien
    setCurrentPage(1); 
  }, [filters, location.pathname]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await apiClient.get('/productos', {
          params: {
            ...filters,
            page: currentPage,
            limit: 10, // Puedes ajustar este número
          },
        });
        setData(response.data);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [currentPage, filters, location.pathname]);

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">{title}</h1>
      {loading ? (
        <p className="text-center dark:text-gray-400">Cargando...</p>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {data.productos.map((producto) => (
              <ProductoCard key={producto.id} producto={producto} />
            ))}
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={data.totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default CatalogPage;