import { useParams, useNavigate } from 'react-router-dom';
import { useSuspensePokemon } from '../hooks/useSuspensePokemon';
import { type PokemonType, type PokemonStat, type PokemonAbility } from '../types/pokemon';
import { FiZap, FiChevronLeft, FiEyeOff } from 'react-icons/fi';

const typeColors: { [key: string]: string } = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};

export function PokemonDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: pokemon } = useSuspensePokemon(id!);

  const pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
  const primaryType = pokemon.types[0]?.type.name || 'normal';
  const headerColor = typeColors[primaryType] || typeColors.normal;

  return (
    <div className='min-h-screen bg-gray-200'>
      <div className='container mx-auto pt-4'>
   <button
          onClick={() => navigate(-1)}
          className='px-3 h-8  pr-4 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-50 rounded flex items-center mb-6 transition-colors duration-200 cursor-pointer'
        >
          <FiChevronLeft className='mr-1' />
          <span>Back to List</span>
        </button>
      </div>
     

      <div className='max-w-4xl mx-auto px-2 sm:px-4 lg:px-8 pb-4  sm:pb-8'>

        <div className='bg-white rounded-xl shadow-lg overflow-hidden'>
          <div className='px-4 py-6 sm:px-8 text-white text-center' style={{ background: headerColor }}>
            <div className='flex items-center justify-center space-x-2 sm:space-x-3'>
              <FiZap size={20} className='sm:w-6 sm:h-6' />
              <h1 className='text-xl sm:text-2xl font-bold'>{pokemonName}</h1>
            </div>
            <p className='text-sm sm:text-base mt-1 opacity-90'>#{pokemon.id.toString().padStart(3, '0')}</p>
          </div>

          <div className='flex flex-col lg:flex-row'>
            <div className='w-full lg:w-1/2 p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center'>
              <div className='mb-6'>
                <div className='w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 bg-gray-100 rounded-full flex items-center justify-center'>
                  <img
                    src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}
                    alt={pokemonName}
                    className='w-40 h-40 sm:w-56 sm:h-56 lg:w-64 lg:h-64 object-contain'
               
                  />
                </div>
              </div>

              <div className='mb-8 flex justify-center gap-2 flex-wrap'>
                {pokemon.types.map((type: PokemonType) => (
                  <span
                    key={type.type.name}
                    className='px-4 py-1 rounded-full text-white font-medium text-sm'
                    style={{ backgroundColor: typeColors[type.type.name] || typeColors.normal }}
                  >
                    {type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)}
                  </span>
                ))}
              </div>

              <div className='flex flex-row space-x-4'>
                <div className='text-center bg-gray-100 rounded-2xl px-4 py-3 sm:px-6 sm:py-4'>
                  <div className='text-gray-600 text-sm mb-2 flex items-center justify-center'>
                    <svg className='w-4 h-4 mr-1' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4'
                      />
                    </svg>
                    Height
                  </div>
                  <div className='text-xl font-bold text-gray-900'>{(pokemon.height / 10).toFixed(1)} m</div>
                </div>
                <div className='text-center bg-gray-100 rounded-2xl px-4 py-3 sm:px-6 sm:py-4'>
                  <div className='text-gray-600 text-sm mb-2 flex items-center justify-center'>
                    <svg className='w-4 h-4 mr-1' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                      <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'
                      />
                    </svg>
                    Weight
                  </div>
                  <div className='text-xl font-bold text-gray-900'>{(pokemon.weight / 10).toFixed(1)} kg</div>
                </div>
              </div>
            </div>

            <div className='w-full lg:w-1/2 p-4 sm:p-6 lg:p-8'>
              <div className='mb-6'>
                <h2 className='text-xl font-bold text-gray-900 mb-4'>Base Stats</h2>
                <div className='space-y-3'>
                  {pokemon.stats.map((stat: PokemonStat) => {
                    const statName = stat.stat.name
                      .split('-')
                      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
                      .join(' ')
                      .replace('Special', 'Sp.');

                    return (
                      <div key={stat.stat.name}>
                        <div className='flex justify-between items-center mb-1'>
                          <div className='text-sm font-semibold text-gray-800'>{statName}</div>
                          <div className='text-sm font-bold text-gray-900'>{stat.base_stat}</div>
                        </div>
                        <div className='bg-gray-200 rounded-full h-2'>
                          <div
                            className='h-2 rounded-full bg-gray-800'
                            style={{ width: `${Math.min((stat.base_stat / 100) * 100, 100)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className='mb-6'>
                <h2 className='text-xl font-bold text-gray-900 mb-4'>Abilities</h2>
                <div className='flex flex-wrap gap-2'>
                  {pokemon.abilities.map((ability: PokemonAbility) => (
                    <span
                      key={ability.ability.name}
                      className={
                        ability.is_hidden
                          ? 'border  px-3 py-1 rounded-full border-gray-400 text-sm font-medium text-gray-700 flex items-center gap-1'
                          : ' px-3 py-1 rounded-full bg-gray-100 text-sm font-medium text-gray-800'
                      }
                    >
                      {ability.ability.name.replace('-', ' ')}
                      {ability.is_hidden && <FiEyeOff size={14} />}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className='text-xl  text-gray-900  font-bold mb-4'>Base Experience</h2>
                <div className='text-3xl font-bold' style={{ color: headerColor }}>
                  {pokemon.base_experience} XP
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
