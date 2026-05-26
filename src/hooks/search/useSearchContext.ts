
import { SearchContext } from '@/contexts/search/searchContext';
import { useContext } from 'react';


export function useSearchContext() {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearchContext must be inside <SearchProvider>');
  return ctx;
}
