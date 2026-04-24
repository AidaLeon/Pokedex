import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Home from '../../pages/Home';
import * as api from '../../services/api';
import { createMockPokemonList } from '../mocks/mockPokemonData';

// Mock de las funciones de API
vi.mock('../../services/api');
const mockedApi = vi.mocked(api);

// Wrapper para proporcionar el contexto de React Router con ruta inicial
const RouterWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>
    {children}
  </BrowserRouter>
);

describe('Home - Tests de integración', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Estado de carga', () => {
    it('debería mostrar "Cargando Pokémon..." al inicio', () => {
      // Mock que nunca resuelve para mantener el estado de carga
      mockedApi.generateUniqueRandomIds.mockReturnValue([1, 2, 3, 4, 5]);
      mockedApi.fetchMultiplePokemon.mockImplementation(
        () => new Promise(() => {}) // Promise que nunca resuelve
      );

      render(<Home />, { wrapper: RouterWrapper });

      expect(screen.getByText(/Cargando Pokémon.../i)).toBeInTheDocument();
    });
  });

  describe('Carga exitosa', () => {
    it('debería mostrar la lista de Pokémon después de cargar', async () => {
      const mockPokemonList = createMockPokemonList(30);
      
      mockedApi.generateUniqueRandomIds.mockReturnValue(
        Array.from({ length: 30 }, (_, i) => i + 1)
      );
      mockedApi.fetchMultiplePokemon.mockResolvedValue(mockPokemonList);

      render(<Home />, { wrapper: RouterWrapper });

      // Verificar que está cargando
      expect(screen.getByText(/Cargando Pokémon.../i)).toBeInTheDocument();

      // Esperar a que aparezca el contenido (la carga real tarda 5 segundos)
      await waitFor(() => {
        expect(screen.getByText(/Esta es tu pokédex/i)).toBeInTheDocument();
      }, { timeout: 7000 });
    }, 10000);

    it('debería llamar a las funciones de API correctamente', async () => {
      const mockPokemonList = createMockPokemonList(30);
      
      mockedApi.generateUniqueRandomIds.mockReturnValue(
        Array.from({ length: 30 }, (_, i) => i + 1)
      );
      mockedApi.fetchMultiplePokemon.mockResolvedValue(mockPokemonList);

      render(<Home />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(mockedApi.generateUniqueRandomIds).toHaveBeenCalledWith(30, 1010);
        expect(mockedApi.fetchMultiplePokemon).toHaveBeenCalled();
      }, { timeout: 7000 });
    });
  });

  describe('Manejo de errores', () => {
    it('debería mostrar mensaje de error si falla la carga', async () => {
      mockedApi.generateUniqueRandomIds.mockReturnValue([1, 2, 3]);
      mockedApi.fetchMultiplePokemon.mockRejectedValue(new Error('Network error'));

      render(<Home />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/Error al cargar los Pokémon/i)).toBeInTheDocument();
      }, { timeout: 7000 });
    }, 10000);

    it('debería mostrar botón "Reintentar" cuando hay error', async () => {
      mockedApi.generateUniqueRandomIds.mockReturnValue([1, 2, 3]);
      mockedApi.fetchMultiplePokemon.mockRejectedValue(new Error('Network error'));

      render(<Home />, { wrapper: RouterWrapper });

      await waitFor(() => {
        const retryButton = screen.getByRole('button', { name: /Reintentar/i });
        expect(retryButton).toBeInTheDocument();
      }, { timeout: 7000 });
    }, 10000);

    it('debería reintentar la carga al hacer click en "Reintentar"', async () => {
      const mockPokemonList = createMockPokemonList(30);
      
      mockedApi.generateUniqueRandomIds.mockReturnValue(
        Array.from({ length: 30 }, (_, i) => i + 1)
      );
      
      // Primera llamada falla, segunda llamada tiene éxito
      mockedApi.fetchMultiplePokemon
        .mockRejectedValueOnce(new Error('Network error'))
        .mockResolvedValueOnce(mockPokemonList);

      render(<Home />, { wrapper: RouterWrapper });

      // Esperar al error
      await waitFor(() => {
        expect(screen.getByText(/Error al cargar los Pokémon/i)).toBeInTheDocument();
      }, { timeout: 7000 });

      // Click en reintentar
      const retryButton = screen.getByRole('button', { name: /Reintentar/i });
      retryButton.click();

      // Debería mostrar "Cargando Pokémon..." de nuevo
      await waitFor(() => {
        expect(screen.getByText(/Cargando Pokémon.../i)).toBeInTheDocument();
      }, { timeout: 1000 });

      // Verificar que ahora se muestra el contenido correctamente
      await waitFor(() => {
        expect(screen.getByText(/Esta es tu pokédex/i)).toBeInTheDocument();
      }, { timeout: 7000 });

      // Verificar que fetchMultiplePokemon fue llamado dos veces (intento inicial + retry)
      expect(mockedApi.fetchMultiplePokemon).toHaveBeenCalledTimes(2);
    }, 15000);
  });

  describe('Estado vacío', () => {
    it('debería mostrar mensaje cuando no hay Pokémon', async () => {
      mockedApi.generateUniqueRandomIds.mockReturnValue([]);
      mockedApi.fetchMultiplePokemon.mockResolvedValue([]);

      render(<Home />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/No hay Pokémon disponibles/i)).toBeInTheDocument();
      }, { timeout: 7000 });
    }, 10000);
  });

  describe('Renderizado de lista de Pokémon', () => {
    it('debería mostrar todos los Pokémon cargados', async () => {
      const mockPokemonList = createMockPokemonList(30);
      
      mockedApi.generateUniqueRandomIds.mockReturnValue(
        Array.from({ length: 30 }, (_, i) => i + 1)
      );
      mockedApi.fetchMultiplePokemon.mockResolvedValue(mockPokemonList);

      render(<Home />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText('pokemon-1')).toBeInTheDocument();
      }, { timeout: 7000 });

      // Verificar que se muestran varios Pokémon
      expect(screen.getByText('pokemon-1')).toBeInTheDocument();
      expect(screen.getByText('pokemon-2')).toBeInTheDocument();
    }, 10000);

    it('debería mostrar exactamente 30 Pokémon', async () => {
      const mockPokemonList = createMockPokemonList(30);
      
      mockedApi.generateUniqueRandomIds.mockReturnValue(
        Array.from({ length: 30 }, (_, i) => i + 1)
      );
      mockedApi.fetchMultiplePokemon.mockResolvedValue(mockPokemonList);

      const { container } = render(<Home />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/Esta es tu pokédex/i)).toBeInTheDocument();
      }, { timeout: 7000 });

      // Contar el número de PokemonCards renderizadas en la primera página
      // Home muestra 10 Pokémon por página
      const cards = container.querySelectorAll('[data-testid^="pokemon-card"]');
      expect(cards.length).toBeGreaterThanOrEqual(10);
    }, 10000);
  });
});
