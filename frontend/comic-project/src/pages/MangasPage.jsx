import { useMemo } from 'react';
import CatalogPage from './CatalogPage';

const MangasPage = () => {
  const filters = useMemo(() => ({ tipo: 'manga' }), []);

  return <CatalogPage title="Mangas" filters={filters} />;
};

export default MangasPage;
