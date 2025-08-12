import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import CatalogPage from './CatalogPage';

const EditorialDetailPage = () => {
  const { id } = useParams(); // Obtiene el ID de la URL
  const editorialNombres = { '1': 'Panini', '2': 'Ivrea' };

  // Memorizamos el objeto de filtros. Se volverá a crear solo si el 'id' cambia.
  const filters = useMemo(() => ({ editorial_id: id }), [id]);

  return (
    <CatalogPage 
      title={`Catálogo de ${editorialNombres[id] || 'Editorial'}`} 
      filters={filters} 
    />
  );
};

export default EditorialDetailPage;
