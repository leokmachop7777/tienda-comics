import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import CatalogPage from './CatalogPage';

const EditorialDetailPage = () => {
  const { id } = useParams(); 
  const editorialNombres = { '1': 'Panini', '2': 'Ivrea' };

  const filters = useMemo(() => ({ editorial_id: id }), [id]);

  return (
    <CatalogPage 
      title={`Catálogo de ${editorialNombres[id] || 'Editorial'}`} 
      filters={filters} 
    />
  );
};

export default EditorialDetailPage;
