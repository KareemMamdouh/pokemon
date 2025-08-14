import { type QueryClient } from '@tanstack/react-query'
import { fetchPokemon, fetchPokemonList } from './pokemonApi'

// Query keys
export const pokemonKeys = {
  all: ['pokemon'] as const,
  lists: () => [...pokemonKeys.all, 'list'] as const,
  list: (limit: number, offset: number) => [...pokemonKeys.lists(), { limit, offset }] as const,
  details: () => [...pokemonKeys.all, 'detail'] as const,
  detail: (id: string | number) => [...pokemonKeys.details(), id] as const,
}

// Prefetch functions
export function prefetchPokemon(queryClient: QueryClient, id: string | number) {
  return queryClient.prefetchQuery({
    queryKey: pokemonKeys.detail(id),
    queryFn: () => fetchPokemon(id),
    staleTime: 10 * 60 * 1000,
  })
}

export function prefetchPokemonList(queryClient: QueryClient, limit = 20, offset = 0) {
  return queryClient.prefetchQuery({
    queryKey: pokemonKeys.list(limit, offset),
    queryFn: () => fetchPokemonList(limit, offset),
    staleTime: 5 * 60 * 1000,
  })
}