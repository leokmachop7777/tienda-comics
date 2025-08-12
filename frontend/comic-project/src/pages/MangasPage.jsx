import { useMemo } from 'react';
import CatalogPage from './CatalogPage';

const MangasPage = () => {
  // Memorizamos el objeto de filtros para 'manga'.
  const filters = useMemo(() => ({ tipo: 'manga' }), []);

  return <CatalogPage title="Mangas" filters={filters} />;
};

export default MangasPage;
