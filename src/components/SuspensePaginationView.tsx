import { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { PokemonCard } from './PokemonCard';
import { PaginationControls } from './PaginationControls';
import { useSuspensePokemonList } from '../hooks/useSuspensePokemonList';
import { prefetchPokemonList } from '../services/queries';
import { type PokemonListItem } from '../types/pokemon';

interface SuspensePaginationViewProps {
  initialPage?: number;
  onPageChange?: (page: number) => void;
}

export function SuspensePaginationView({ initialPage = 1, onPageChange }: SuspensePaginationViewProps) {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(initialPage);
  const { data: paginationData, pagination } = useSuspensePokemonList(20, currentPage);

  useEffect(() => {
    setCurrentPage(initialPage);
  }, [initialPage]);

  const handlePageChange = (page: number) => {

    const nextOffset = (page) * 20;
    const prevOffset = Math.max(0, (page - 2) * 20);
    
    if (page < pagination.totalPages) {
      prefetchPokemonList(queryClient, 20, nextOffset);
    }
    if (page > 2) {
      prefetchPokemonList(queryClient, 20, prevOffset);
    }
    
    setCurrentPage(page);
    onPageChange?.(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-8">

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {paginationData.results.map((pokemon: PokemonListItem) => (
          <PokemonCard key={pokemon.name} pokemon={pokemon} />
        ))}
      </div>


      <PaginationControls
        pagination={pagination}
        onPageChange={handlePageChange}
        className="mt-12"
      />
    </div>
  );
}