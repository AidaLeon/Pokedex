import { useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchPokemonById } from '../services/api';
import type { DatosPokemon } from '../types/pokemon';
import { getTypeInSpanish } from '../utils/translations';

const typeColorMap: { [key: string]: { border: string; bg: string; glow: string; badge: string; neonColor: string } } = {
  normal: { border: 'border-gray-400', bg: 'bg-gray-200', glow: 'shadow-gray-400/50', badge: 'bg-gray-500', neonColor: '#9ca3af' },
  fire: { border: 'border-red-500', bg: 'bg-red-200', glow: 'shadow-red-500/50', badge: 'bg-red-600', neonColor: '#ef4444' },
  water: { border: 'border-blue-500', bg: 'bg-blue-200', glow: 'shadow-blue-500/50', badge: 'bg-blue-600', neonColor: '#3b82f6' },
  electric: { border: 'border-yellow-400', bg: 'bg-yellow-200', glow: 'shadow-yellow-400/50', badge: 'bg-yellow-500', neonColor: '#facc15' },
  grass: { border: 'border-green-500', bg: 'bg-green-200', glow: 'shadow-green-500/50', badge: 'bg-green-600', neonColor: '#22c55e' },
  ice: { border: 'border-cyan-300', bg: 'bg-cyan-100', glow: 'shadow-cyan-300/50', badge: 'bg-cyan-500', neonColor: '#67e8f9' },
  fighting: { border: 'border-red-700', bg: 'bg-red-300', glow: 'shadow-red-700/50', badge: 'bg-red-700', neonColor: '#b91c1c' },
  poison: { border: 'border-purple-500', bg: 'bg-purple-200', glow: 'shadow-purple-500/50', badge: 'bg-purple-600', neonColor: '#a855f7' },
  ground: { border: 'border-yellow-600', bg: 'bg-yellow-300', glow: 'shadow-yellow-600/50', badge: 'bg-yellow-700', neonColor: '#ca8a04' },
  flying: { border: 'border-indigo-400', bg: 'bg-indigo-200', glow: 'shadow-indigo-400/50', badge: 'bg-indigo-500', neonColor: '#818cf8' },
  psychic: { border: 'border-pink-500', bg: 'bg-pink-200', glow: 'shadow-pink-500/50', badge: 'bg-pink-600', neonColor: '#ec4899' },
  bug: { border: 'border-lime-500', bg: 'bg-lime-200', glow: 'shadow-lime-500/50', badge: 'bg-lime-600', neonColor: '#84cc16' },
  rock: { border: 'border-yellow-700', bg: 'bg-yellow-400', glow: 'shadow-yellow-700/50', badge: 'bg-yellow-800', neonColor: '#a16207' },
  ghost: { border: 'border-purple-700', bg: 'bg-purple-300', glow: 'shadow-purple-700/50', badge: 'bg-purple-700', neonColor: '#7e22ce' },
  dragon: { border: 'border-indigo-600', bg: 'bg-indigo-300', glow: 'shadow-indigo-600/50', badge: 'bg-indigo-700', neonColor: '#4f46e5' },
  dark: { border: 'border-gray-800', bg: 'bg-gray-400', glow: 'shadow-gray-800/50', badge: 'bg-gray-800', neonColor: '#1f2937' },
  steel: { border: 'border-gray-500', bg: 'bg-gray-300', glow: 'shadow-gray-500/50', badge: 'bg-gray-600', neonColor: '#6b7280' },
  fairy: { border: 'border-pink-400', bg: 'bg-pink-100', glow: 'shadow-pink-400/50', badge: 'bg-pink-500', neonColor: '#f472b6' },
};

const PokemonModal = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [pokemon, setPokemon] = useState<DatosPokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [hasImageError, setHasImageError] = useState(false);
  const [, setIsOffline] = useState(false);

  useEffect(() => {
    // Detectar estado de conexión
    setIsOffline(!navigator.onLine);

    const validateImages = (imageUrls: string[]): Promise<void> => {
      return new Promise((resolve, reject) => {
        let loadedCount = 0;
        let hasError = false;

        imageUrls.forEach((url) => {
          const img = new Image();
          
          img.onload = () => {
            loadedCount++;
            if (loadedCount === imageUrls.length && !hasError) {
              resolve();
            }
          };

          img.onerror = () => {
            hasError = true;
            reject(new Error(`Failed to load image: ${url}`));
          };

          img.src = url;
        });
      });
    };

    const loadPokemon = async () => {
      if (id) {
        try {
          const data = await fetchPokemonById(parseInt(id));
          
          // Validar que las imágenes cargan correctamente
          await validateImages([data.urlImagen, data.sprite]);
          
          // Solo si las imágenes cargan exitosamente, mostrar el pokemon
          setPokemon(data);
          setError(false);
        } catch (err) {
          console.error('Error loading pokemon or images:', err);
          setError(true);
        } finally {
          setLoading(false);
        }
      }
    };

    loadPokemon();
  }, [id]);

  const handleImageError = () => {
    console.log('Error loading pokemon image - treating as complete failure');
    setHasImageError(true);
  };

  const handleClose = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl p-8">
          <p className="text-lg">Cargando...</p>
        </div>
      </div>
    );
  }

  if (error || !pokemon || hasImageError) {
    return (
      <div 
        className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
        onClick={handleClose}
      >
        <div
          className="relative bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold transition-colors shadow-lg"
          >
            ×
          </button>
          <p className="text-2xl text-red-600 mb-6">No se pudo cargar este Pokémon</p>
          <button
            onClick={handleClose}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-bold transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    );
  }

  const typeColors = typeColorMap[pokemon.type] || typeColorMap.normal;

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
      onClick={handleClose}
    >
      <div
        className={`neon-border neon-${pokemon.type} relative bg-white rounded-2xl p-8 max-w-2xl w-full shadow-2xl animate-[scale-in_0.3s_ease-out] max-h-[90vh] overflow-y-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold transition-colors shadow-lg"
        >
          ×
        </button>

        {/* Contenido del modal */}
        <div className="flex flex-col items-center">
          {/* Imagen grande */}
          <img
            src={pokemon.urlImagen}
            alt={pokemon.name}
            className="w-64 h-64 object-contain drop-shadow-2xl mb-6"
            onError={handleImageError}
          />

          {/* Nombre y ID */}
          <h1 className="text-3xl font-bold text-gray-800 capitalize mb-4">
            {pokemon.name} <span className="text-gray-500">#{pokemon.id.toString().padStart(3, '0')}</span>
          </h1>

          {/* Sprite y detalles */}
          <div 
            className={`${typeColors.bg} rounded-xl p-6 w-full border-4 ${typeColors.border}`}
          >
            <div className="flex items-center justify-center mb-4">
              <img
                src={pokemon.sprite}
                alt={pokemon.name}
                className="w-32 h-32 object-contain"
                onError={handleImageError}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 text-center">
              <div>
                <span className="font-bold text-gray-800">Tipo: </span>
                <span className={`inline-block px-4 py-2 rounded-full text-sm font-bold text-white ${typeColors.badge} shadow-md`}>
                  {getTypeInSpanish(pokemon.type)}
                </span>
              </div>

              <div className="text-gray-800">
                <span className="font-bold">Altura: </span>
                {(pokemon.height / 10).toFixed(1)} m
              </div>

              <div className="text-gray-800">
                <span className="font-bold">Peso: </span>
                {(pokemon.weight / 10).toFixed(1)} kg
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonModal;
