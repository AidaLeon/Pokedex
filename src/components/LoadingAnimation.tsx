const LoadingAnimation = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        {/* Stack de cartas Pokémon */}
        <div className="relative w-48 h-64 mx-auto mb-8">
          {/* Carta 1 */}
          <div className="pokemon-card card-1 absolute inset-0 bg-gradient-to-br from-yellow-300 via-yellow-200 to-yellow-400 rounded-xl border-4 border-yellow-500 shadow-2xl"></div>
          
          {/* Carta 2 */}
          <div className="pokemon-card card-2 absolute inset-0 bg-gradient-to-br from-blue-300 via-blue-200 to-blue-400 rounded-xl border-4 border-blue-500 shadow-2xl"></div>
          
          {/* Carta 3 */}
          <div className="pokemon-card card-3 absolute inset-0 bg-gradient-to-br from-red-300 via-red-200 to-red-400 rounded-xl border-4 border-red-500 shadow-2xl"></div>
        </div>

        {/* Texto de carga */}
        <p className="text-white text-xl md:text-2xl animate-pulse">
          Cargando Pokémon...
        </p>
      </div>
    </div>
  );
};

export default LoadingAnimation;
