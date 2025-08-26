import { useMemo } from 'react';
import CatalogPage from './CatalogPage';

const ComicsPage = () => {
  const filters = useMemo(() => ({ tipo: 'comic' }), []);

  return <CatalogPage title="Cómics" filters={filters} />;
};

export default ComicsPage;
