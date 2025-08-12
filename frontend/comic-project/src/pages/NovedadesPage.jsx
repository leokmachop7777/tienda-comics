import { useMemo } from 'react';
import CatalogPage from './CatalogPage';

const NovedadesPage = () => {
  // Creamos un objeto de filtros vacío y lo memorizamos.
  // El array vacío [] como dependencia asegura que solo se cree una vez.
  const filters = useMemo(() => ({}), []);

  return <CatalogPage title="Novedades" filters={filters} />;
};

export default NovedadesPage;
