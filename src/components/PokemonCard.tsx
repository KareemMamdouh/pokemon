import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { type PokemonListItem } from '../types/pokemon';
import { extractPokemonId, getPokemonImageUrl } from '../services/pokemonApi';
import { prefetchPokemon } from '../services/queries';

interface PokemonCardProps {
  pokemon: PokemonListItem;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const queryClient = useQueryClient();
  const pokemonId = extractPokemonId(pokemon.url);
  const imageUrl = getPokemonImageUrl(pokemonId);
  const pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

  const handleMouseEnter = () => {
    prefetchPokemon(queryClient, pokemonId);
  };

  return (
    <Link 
      to={`/pokemon/${pokemonId}`}
      onMouseEnter={handleMouseEnter}
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-200 group"
    >
      <div className="aspect-square rounded-xl bg-gray-50  mb-3 flex items-center justify-center overflow-hidden">
        <img
          src={imageUrl}
          alt={pokemonName}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
          loading="lazy"
         
        />
      </div>
      <div className="text-center">
        <h3 className="font-semibold text-gray-900 text-lg mb-1">
          {pokemonName}
        </h3>
        <p className="text-sm text-gray-500">
          #{pokemonId.toString().padStart(3, '0')}
        </p>
      </div>
    </Link>
  );
}