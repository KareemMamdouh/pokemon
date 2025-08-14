import { useSuspenseQuery, useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { fetchPokemon, fetchPokemonList } from './pokemonApi'
import { pokemonKeys } from './queries'

// Suspense-enabled Pokemon list query
export function useSuspensePokemonListQuery(limit = 20, offset = 0) {
  return useSuspenseQuery({
    queryKey: pokemonKeys.list(limit, offset),
    queryFn: () => fetchPokemonList(limit, offset),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Suspense-enabled Pokemon detail query
export function useSuspensePokemonQuery(id: string | number) {
  return useSuspenseQuery({
    queryKey: pokemonKeys.detail(id),
    queryFn: () => fetchPokemon(id),
    staleTime: 10 * 60 * 1000, // 10 minutes (Pokemon details change rarely)
    gcTime: 30 * 60 * 1000, // 30 minutes
  })
}

// Suspense-enabled infinite Pokemon list query
export function useSuspenseInfinitePokemonQuery(limit = 20) {
  return useSuspenseInfiniteQuery({
    queryKey: [...pokemonKeys.lists(), 'infinite', { limit }],
    queryFn: ({ pageParam = 0 }) => fetchPokemonList(limit, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage.next) return undefined
      return allPages.length * limit
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}