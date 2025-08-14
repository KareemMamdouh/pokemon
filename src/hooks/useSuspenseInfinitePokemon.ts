import { useMemo } from 'react';
import { type PokemonListItem } from '../types/pokemon';
import { useSuspenseInfinitePokemonQuery } from '../services/suspenseQueries';

interface UseSuspenseInfinitePokemonResult {
  pokemon: PokemonListItem[];
  hasMore: boolean;
  loadMore: () => void;
  retry: () => void;
  isFetchingNextPage: boolean;
}

export function useSuspenseInfinitePokemon(limit = 20): UseSuspenseInfinitePokemonResult {
  const {
    data,
    hasNextPage,
    fetchNextPage,
    refetch,
    isFetchingNextPage
  } = useSuspenseInfinitePokemonQuery(limit);

  const pokemon = useMemo(() => {
    return data.pages.flatMap(page => page.results);
  }, [data]);

  return {
    pokemon,
    hasMore: !!hasNextPage,
    loadMore: fetchNextPage,
    retry: refetch,
    isFetchingNextPage
  };
}