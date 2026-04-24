import { useNavigate, useLocation } from 'react-router-dom';
import type { DatosPokemon } from '../types/pokemon.ts';
import { getTypeInSpanish } from '../utils/translations.ts';

interface PokemonCardProps {
  pokemon: DatosPokemon;
}

const typeColorMap: { [key: string]: { border: string; bg: string; glow: string; badge: string; imageBg: string } } = {
  normal: { border: 'border-gray-400', bg: 'bg-gray-200', glow: 'shadow-gray-400/50', badge: 'bg-gray-500', imageBg: 'bg-gray-50' },
  fire: { border: 'border-red-500', bg: 'bg-red-200', glow: 'shadow-red-500/50', badge: 'bg-red-600', imageBg: 'bg-red-50' },
  water: { border: 'border-blue-500', bg: 'bg-blue-200', glow: 'shadow-blue-500/50', badge: 'bg-blue-600', imageBg: 'bg-blue-50' },
  electric: { border: 'border-yellow-400', bg: 'bg-yellow-200', glow: 'shadow-yellow-400/50', badge: 'bg-yellow-500', imageBg: 'bg-yellow-50' },
  grass: { border: 'border-green-500', bg: 'bg-green-200', glow: 'shadow-green-500/50', badge: 'bg-green-600', imageBg: 'bg-green-50' },
  ice: { border: 'border-cyan-300', bg: 'bg-cyan-100', glow: 'shadow-cyan-300/50', badge: 'bg-cyan-500', imageBg: 'bg-cyan-50' },
  fighting: { border: 'border-red-700', bg: 'bg-red-300', glow: 'shadow-red-700/50', badge: 'bg-red-700', imageBg: 'bg-red-100' },
  poison: { border: 'border-purple-500', bg: 'bg-purple-200', glow: 'shadow-purple-500/50', badge: 'bg-purple-600', imageBg: 'bg-purple-50' },
  ground: { border: 'border-yellow-800', bg: 'bg-yellow-500', glow: 'shadow-yellow-800/50', badge: 'bg-yellow-900', imageBg: 'bg-yellow-50' },
  flying: { border: 'border-indigo-400', bg: 'bg-indigo-200', glow: 'shadow-indigo-400/50', badge: 'bg-indigo-500', imageBg: 'bg-indigo-50' },
  psychic: { border: 'border-pink-500', bg: 'bg-pink-200', glow: 'shadow-pink-500/50', badge: 'bg-pink-600', imageBg: 'bg-pink-50' },
  bug: { border: 'border-lime-500', bg: 'bg-lime-200', glow: 'shadow-lime-500/50', badge: 'bg-lime-600', imageBg: 'bg-lime-50' },
  rock: { border: 'border-zinc-500', bg: 'bg-zinc-400', glow: 'shadow-zinc-500/50', badge: 'bg-zinc-600', imageBg: 'bg-zinc-100' },
  ghost: { border: 'border-purple-700', bg: 'bg-purple-300', glow: 'shadow-purple-700/50', badge: 'bg-purple-700', imageBg: 'bg-purple-100' },
  dragon: { border: 'border-indigo-600', bg: 'bg-indigo-300', glow: 'shadow-indigo-600/50', badge: 'bg-indigo-700', imageBg: 'bg-indigo-100' },
  dark: { border: 'border-gray-800', bg: 'bg-gray-400', glow: 'shadow-gray-800/50', badge: 'bg-gray-800', imageBg: 'bg-gray-200' },
  steel: { border: 'border-gray-500', bg: 'bg-gray-300', glow: 'shadow-gray-500/50', badge: 'bg-gray-600', imageBg: 'bg-gray-100' },
  fairy: { border: 'border-pink-400', bg: 'bg-pink-100', glow: 'shadow-pink-400/50', badge: 'bg-pink-500', imageBg: 'bg-pink-50' },
};

const PokemonCard = ({ pokemon }: PokemonCardProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const typeColors = typeColorMap[pokemon.type] || typeColorMap.normal;

  const handleClick = () => {
    navigate(`/pokemon/${pokemon.id}`, { state: { background: location } });
  };

  return (
    <div
      data-testid={`pokemon-card-${pokemon.id}`}
      onClick={handleClick}
      className={`
        relative cursor-pointer rounded-lg overflow-hidden
        bg-gradient-to-br from-white to-gray-100
        border-2 ${typeColors.border}
        shadow-lg
        transition-all duration-300 ease-in-out
        hover:scale-110 hover:shadow-xl hover:z-50 hover:${typeColors.border} hover:border-4
        active:scale-95
        isolate
      `}
    >
      {/* Imagen superior */}
      <div className={`${typeColors.imageBg} p-0.5 flex items-center justify-center min-h-[40px]`}>
        <img
          src={pokemon.urlImagen}
          alt={pokemon.name}
          className="w-full h-full object-contain drop-shadow-lg transition-transform duration-300 hover:scale-110"
        />
      </div>

      {/* Información inferior */}
      <div className={`${typeColors.bg} p-2 border-t-2 ${typeColors.border}`}>
        <h3 className="text-center text-sm xl:text-base font-bold text-gray-800 capitalize truncate mb-1">
          {pokemon.name}
        </h3>
        <div className="text-center">
          <span className={`inline-block px-3 py-1 rounded-full text-xs xl:text-sm font-bold text-white ${typeColors.badge}  shadow-sm`}>
            {getTypeInSpanish(pokemon.type)}
          </span>
        </div>
      </div>

      {/* Badge de ID */}
      <div className="absolute top-1 right-1 bg-black/70 text-white px-2 py-1 rounded-full text-xs xl:text-sm font-bold">
        #{pokemon.id.toString().padStart(3, '0')}
      </div>
    </div>
  );
};

export default PokemonCard;
