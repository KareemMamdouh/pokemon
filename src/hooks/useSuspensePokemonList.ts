import { type PaginationInfo, type PokemonListResponse } from '../types/pokemon';
import { useSuspensePokemonListQuery } from '../services/suspenseQueries';

interface UseSuspensePokemonListResult {
  data: PokemonListResponse;
  pagination: PaginationInfo;
  retry: () => void;
}

export function useSuspensePokemonList(limit = 20, page = 1): UseSuspensePokemonListResult {
  const offset = (page - 1) * limit;
  const { data, refetch } = useSuspensePokemonListQuery(limit, offset);

  const pagination: PaginationInfo = {
    currentPage: page,
    totalPages: Math.ceil(data.count / limit),
    totalCount: data.count,
    limit
  };

  return {
    data,
    pagination,
    retry: refetch
  };
}