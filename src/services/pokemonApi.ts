import { type Pokemon, type PokemonListResponse } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

class PokemonApiError extends Error {
  status?: number;
  
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'PokemonApiError';
    this.status = status;
  }
}

async function fetchWithRetry(url: string, retries = 3): Promise<Response> {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new PokemonApiError(`HTTP error! status: ${response.status}`, response.status);
      }
      return response;
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
    }
  }
  throw new PokemonApiError('Max retries reached');
}

export async function fetchPokemonList(limit = 20, offset = 0): Promise<PokemonListResponse> {
  try {
    const response = await fetchWithRetry(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    const data = await response.json();
    return data;
  } catch (error) {
    throw new PokemonApiError(
      error instanceof Error ? error.message : 'Failed to fetch Pokemon list'
    );
  }
}

export async function fetchPokemon(idOrName: string | number): Promise<Pokemon> {
  try {
    const response = await fetchWithRetry(`${BASE_URL}/pokemon/${idOrName}`);
    const data = await response.json();
    return data;
  } catch (error) {
    throw new PokemonApiError(
      error instanceof Error ? error.message : `Failed to fetch Pokemon: ${idOrName}`
    );
  }
}

export function extractPokemonId(url: string): number {
  const matches = url.match(/\/pokemon\/(\d+)\//);
  return matches ? parseInt(matches[1], 10) : 0;
}

export function getPokemonImageUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export { PokemonApiError };