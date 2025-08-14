import { useSuspensePokemonQuery } from '../services/suspenseQueries'
import { type Pokemon } from '../types/pokemon'

interface UseSuspensePokemonResult {
  data: Pokemon;
  retry: () => void;
}

export function useSuspensePokemon(idOrName: string | number): UseSuspensePokemonResult {
  const { data, refetch } = useSuspensePokemonQuery(idOrName)

  return {
    data,
    retry: refetch
  }
}