import { useMemo } from 'react';
import CatalogPage from './CatalogPage';

const NovedadesPage = () => {
  const filters = useMemo(() => ({}), []);

  return <CatalogPage title="Novedades" filters={filters} />;
};

export default NovedadesPage;
