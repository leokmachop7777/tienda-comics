import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import CatalogPage from './CatalogPage';

const SearchResultsPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');

  const filters = useMemo(() => ({ q: query }), [query]);

  return (
    <CatalogPage 
      title={query ? `Resultados para: "${query}"` : 'Búsqueda'} 
      filters={filters} 
    />
  );
};

export default SearchResultsPage;