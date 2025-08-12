import { useMemo } from 'react';
import CatalogPage from './CatalogPage';

const ComicsPage = () => {
  // Memorizamos el objeto de filtros para 'comic'.
  const filters = useMemo(() => ({ tipo: 'comic' }), []);

  return <CatalogPage title="Cómics" filters={filters} />;
};

export default ComicsPage;
