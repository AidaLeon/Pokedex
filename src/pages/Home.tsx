import { useState, useEffect } from 'react';
import { useLocation, Routes, Route } from 'react-router-dom';
import PokemonModal from '../components/PokemonModal';
import LoadingAnimation from '../components/LoadingAnimation';
import { generateUniqueRandomIds, fetchMultiplePokemon } from '../services/api';
import type { DatosPokemon } from '../types/pokemon';
import PokemonCard from '../components/PokemonCard';

const Home = () => {
  const [pokemon, setPokemon] = useState<DatosPokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [previousPage, setPreviousPage] = useState<number | null>(null);
  const [animationDirection, setAnimationDirection] = useState<'left' | 'right' | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const location = useLocation();

  const POKEMON_PER_PAGE = 10;
  const TOTAL_POKEMON = 30;
  const TOTAL_PAGES = Math.ceil(TOTAL_POKEMON / POKEMON_PER_PAGE);

  useEffect(() => {
    const loadPokemon = async () => {
      setLoading(true);
      setError(false);

      // Esperar mínimo 5 segundos
      const startTime = Date.now();

      try {
        const randomIds = generateUniqueRandomIds(TOTAL_POKEMON, 1010);
        const pokemonData = await fetchMultiplePokemon(randomIds);
        setPokemon(pokemonData);

        const elapsed = Date.now() - startTime;
        const remainingTime = Math.max(5000 - elapsed, 0);

        setTimeout(() => {
          setLoading(false);
        }, remainingTime);
      } catch (err) {
        console.error('Error fetching pokemon:', err);
        
        const elapsed = Date.now() - startTime;
        const remainingTime = Math.max(5000 - elapsed, 0);

        setTimeout(() => {
          setError(true);
          setLoading(false);
        }, remainingTime);
      }
    };

    loadPokemon();
  }, [retryCount]);

  const handleRetry = () => {
    setRetryCount((prev) => prev + 1);
  };

  const handlePageChange = (newPage: number, direction: 'left' | 'right') => {
    if (isTransitioning || newPage === currentPage) return;
    
    // Guardar la página actual como anterior
    setPreviousPage(currentPage);
    setAnimationDirection(direction);
    setIsTransitioning(true);
    
    // Cambiar a la nueva página inmediatamente
    setCurrentPage(newPage);

    // Limpiar después de que termine la animación (500ms)
    setTimeout(() => {
      setIsTransitioning(false);
      setPreviousPage(null);
      setAnimationDirection(null);
    }, 500);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1, 'left');
    }
  };

  const handleNextPage = () => {
    if (currentPage < TOTAL_PAGES) {
      handlePageChange(currentPage + 1, 'right');
    }
  };

  // Calcular Pokémon de la página actual
  const getCurrentPagePokemon = (page: number) => {
    const indexOfLastPokemon = page * POKEMON_PER_PAGE;
    const indexOfFirstPokemon = indexOfLastPokemon - POKEMON_PER_PAGE;
    return pokemon.slice(indexOfFirstPokemon, indexOfLastPokemon);
  };

  const currentPokemon = getCurrentPagePokemon(currentPage);
  const previousPokemon = previousPage !== null ? getCurrentPagePokemon(previousPage) : null;

  const background = location.state?.background;

  if (loading) {
    return <LoadingAnimation />;
  }

  if (error && retryCount < 1) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-2xl">
          <p className="text-2xl mb-4 text-red-600">Error al cargar los Pokémon</p>
          <button
            onClick={handleRetry}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg text-xl font-bold transition-colors"
          >
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  if (error && retryCount >= 1) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-2xl">
          <p className="text-2xl text-red-600">Lo sentimos, no conseguimos cargar tus Pokémon</p>
        </div>
      </div>
    );
  }

  // Estado vacío: la API responde pero no hay Pokémon
  if (!loading && !error && pokemon.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-2xl">
          <p className="text-2xl text-gray-700">No hay Pokémon disponibles</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen xl:h-screen flex flex-col py-4 xl:py-6 px-4 overflow-y-auto xl:overflow-hidden">
      <div className="max-w-full px-8 xl:px-16 mx-auto flex-1 flex flex-col py-4">
        {/* Título */}
        <h1 className="text-3xl md:text-4xl xl:text-5xl font-bold text-white text-center mb-4 xl:mb-6 drop-shadow-lg">
          Esta es tu pokédex
        </h1>

        {/* Grid de Pokémon */}
        <div className="flex-1 mb-4 xl:mb-6 relative overflow-visible min-h-[400px]">
          {/* Grid anterior (saliendo) */}
          {isTransitioning && previousPokemon && (
            <div 
              className={`
                absolute inset-0 xl:h-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-6 2xl:gap-8 xl:content-center
                ${animationDirection === 'left' ? 'animate-slide-out-right' : 'animate-slide-out-left'}
              `}
            >
              {previousPokemon.map((poke) => (
                <PokemonCard key={`prev-${poke.id}`} pokemon={poke} />
              ))}
            </div>
          )}

          {/* Grid actual (entrando o estático) */}
          <div 
            className={`
              xl:h-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-6 2xl:gap-8 xl:content-center
              ${isTransitioning && animationDirection === 'left' ? 'animate-slide-in-left' : ''}
              ${isTransitioning && animationDirection === 'right' ? 'animate-slide-in-right' : ''}
            `}
          >
            {currentPokemon.map((poke) => (
              <PokemonCard key={poke.id} pokemon={poke} />
            ))}
          </div>
        </div>

        {/* Paginación */}
        <div className="flex justify-center items-center gap-2">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1 || isTransitioning}
            className="bg-white hover:bg-gray-200 disabled:bg-gray-400 disabled:cursor-not-allowed text-gray-800 font-bold py-1.5 px-3 rounded-lg text-base transition-colors shadow-lg"
          >
            {'<'}
          </button>

          {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => {
                const direction = page > currentPage ? 'right' : 'left';
                handlePageChange(page, direction);
              }}
              disabled={isTransitioning}
              className={`
                font-bold py-1.5 px-3 rounded-lg text-base transition-colors shadow-lg
                ${
                  currentPage === page
                    ? 'bg-yellow-400 text-gray-800'
                    : 'bg-white hover:bg-gray-200 text-gray-800 disabled:cursor-not-allowed'
                }
              `}
            >
              {page}
            </button>
          ))}

          <button
            onClick={handleNextPage}
            disabled={currentPage === TOTAL_PAGES || isTransitioning}
            className="bg-white hover:bg-gray-200 disabled:bg-gray-400 disabled:cursor-not-allowed text-gray-800 font-bold py-1.5 px-3 rounded-lg text-base transition-colors shadow-lg"
          >
            {'>'}
          </button>
        </div>
      </div>

      {/* Modal con React Router */}
      <Routes location={background || location}>
        <Route path="/pokemon/:id" element={<PokemonModal />} />
      </Routes>
      {background && (
        <Routes>
          <Route path="/pokemon/:id" element={<PokemonModal />} />
        </Routes>
      )}
    </div>
  );
};

export default Home;
