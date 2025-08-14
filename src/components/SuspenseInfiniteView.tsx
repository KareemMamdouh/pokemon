import { PokemonCard } from './PokemonCard';
import { useSuspenseInfinitePokemon } from '../hooks/useSuspenseInfinitePokemon';

export function SuspenseInfiniteView() {
  const { pokemon, hasMore, loadMore, isFetchingNextPage } = useSuspenseInfinitePokemon(20);

  return (
    <div className="space-y-8">

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {pokemon.map((poke) => (
          <PokemonCard key={poke.name} pokemon={poke} />
        ))}
      </div>

      <div className="flex flex-col items-center space-y-6 pt-8">

        {isFetchingNextPage && (
          <div className="flex items-center justify-center space-x-3 py-4">
            <div className="w-6 h-6 border-green-500 border-2  border-t-transparent rounded-full animate-spin"></div>
            <span className="text-green-600 font-medium">Loading more Pokemon...</span>
          </div>
        )}

        {hasMore && !isFetchingNextPage && (
          <button
            onClick={() => loadMore()}
            className="bg-green-600 hover:bg-green-700 text-white py-3 px-8  rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Load More
          </button>
        )}

        <div className="text-center py-2">
          <p className="text-sm text-gray-600 font-medium">
            Showing {pokemon.length} Pokemon
          </p>
        </div>

        {!hasMore && pokemon.length > 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500 text-lg">
              🎉 You've discovered all available Pokemon!
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Total: {pokemon.length} Pokemon
            </p>
          </div>
        )}
      </div>
    </div>
  );
}