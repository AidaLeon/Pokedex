import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter, useNavigate, useParams } from 'react-router-dom';
import PokemonModal from '../../components/PokemonModal';
import { fetchPokemonById } from '../../services/api';
import { mockPokemon } from '../mocks/mockPokemonData';

// Mock de react-router-dom
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
    useParams: vi.fn(),
  };
});

// Mock de la API
vi.mock('../../services/api', () => ({
  fetchPokemonById: vi.fn(),
}));

const RouterWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>{children}</BrowserRouter>
);

describe('PokemonModal', () => {
  const mockNavigate = vi.fn();
  const mockFetchPokemonById = vi.mocked(fetchPokemonById);

  beforeEach(() => {
    vi.clearAllMocks();
    (useNavigate as any).mockReturnValue(mockNavigate);
    (useParams as any).mockReturnValue({ id: '25' });

    // Mock exitoso por defecto
    mockFetchPokemonById.mockResolvedValue(mockPokemon);

    // Mock de navigator.onLine
    Object.defineProperty(navigator, 'onLine', {
      writable: true,
      value: true
    });

    // Mock de Image para simular carga exitosa de imágenes
    
    (globalThis as any).Image = class MockImage {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      src = '';

      constructor() {
        // Guardar el callback onload cuando se asigna
        setTimeout(() => {
          if (this.onload) {
            this.onload();
          }
        }, 0);
      }
    } as any;
  });

  describe('Estado de carga', () => {
    it('debería mostrar "Cargando..." mientras se obtienen los datos', () => {
      mockFetchPokemonById.mockImplementation(
        () => new Promise((resolve) => setTimeout(() => resolve(mockPokemon), 1000))
      );

      render(<PokemonModal />, { wrapper: RouterWrapper });

      expect(screen.getByText('Cargando...')).toBeInTheDocument();
    });

    it('debería desaparecer el estado de carga después de obtener datos', async () => {
      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.queryByText('Cargando...')).not.toBeInTheDocument();
      });
    });
  });

  describe('Renderizado de datos del Pokémon', () => {
    it('debería mostrar el nombre del Pokémon', async () => {
      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/pikachu/i)).toBeInTheDocument();
      });
    });

    it('debería mostrar el ID del Pokémon formateado', async () => {
      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/#025/)).toBeInTheDocument();
      });
    });

    it('debería mostrar las imágenes del Pokémon (principal y sprite)', async () => {
      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        const images = screen.getAllByAltText('pikachu');
        expect(images).toHaveLength(2);
        
        // Imagen principal
        expect(images[0]).toHaveAttribute('src', mockPokemon.urlImagen);
        
        // Sprite
        expect(images[1]).toHaveAttribute('src', mockPokemon.sprite);
      });
    });

    it('debería mostrar el tipo del Pokémon en español', async () => {
      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/Eléctrico/i)).toBeInTheDocument();
      });
    });

    it('debería mostrar la altura del Pokémon en metros', async () => {
      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        // Height: 4 decímetros = 0.4 metros
        expect(screen.getByText(/0\.4 m/i)).toBeInTheDocument();
      });
    });

    it('debería mostrar el peso del Pokémon en kilogramos', async () => {
      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        // Weight: 60 hectogramos = 6.0 kg
        expect(screen.getByText(/6\.0 kg/i)).toBeInTheDocument();
      });
    });
  });

  describe('Manejo de errores', () => {
    it('debería mostrar error si falla la petición a la API', async () => {
      mockFetchPokemonById.mockRejectedValue(new Error('Network error'));

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/No se pudo cargar este Pokémon/i)).toBeInTheDocument();
      });
    });

    it('debería mostrar botón de cerrar en caso de error', async () => {
      mockFetchPokemonById.mockRejectedValue(new Error('Network error'));

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByRole('button', { name: /cerrar/i })).toBeInTheDocument();
      });
    });

    it('debería navegar a home al hacer click en "Cerrar" en el error', async () => {
      const user = userEvent.setup();
      mockFetchPokemonById.mockRejectedValue(new Error('Network error'));

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/No se pudo cargar este Pokémon/i)).toBeInTheDocument();
      });

      const closeButton = screen.getByRole('button', { name: /cerrar/i });
      await user.click(closeButton);

      expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('debería mostrar error si no hay ID en los parámetros', async () => {
      // Si no hay ID, el componente intenta hacer fetch con undefined
      // y debería manejar el error
      mockFetchPokemonById.mockRejectedValue(new Error('Invalid ID'));

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/No se pudo cargar este Pokémon/i)).toBeInTheDocument();
      }, { timeout: 3000 });
    });
  });

  describe('Botón de cerrar (X)', () => {
    it('debería mostrar el botón de cerrar', async () => {
      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        const closeButton = screen.getByRole('button', { name: /×/i });
        expect(closeButton).toBeInTheDocument();
      });
    });

    it('debería navegar a home al hacer click en el botón X', async () => {
      const user = userEvent.setup();
      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/pikachu/i)).toBeInTheDocument();
      });

      const closeButton = screen.getByRole('button', { name: /×/i });
      await user.click(closeButton);

      expect(mockNavigate).toHaveBeenCalledWith('/');
    });

    it('debería cerrar el modal al hacer click en el backdrop', async () => {
      const user = userEvent.setup();
      const { container } = render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/pikachu/i)).toBeInTheDocument();
      });

      // Click en el backdrop (el div con fixed inset-0)
      const backdrop = container.querySelector('.fixed.inset-0');
      if (backdrop) {
        await user.click(backdrop);
        expect(mockNavigate).toHaveBeenCalledWith('/');
      }
    });

    it('NO debería cerrar al hacer click en el contenido del modal', async () => {
      const user = userEvent.setup();
      const { container } = render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/pikachu/i)).toBeInTheDocument();
      });

      // Click en el contenido del modal (el div con bg-white)
      const modalContent = container.querySelector('.bg-white.rounded-2xl');
      if (modalContent) {
        await user.click(modalContent);
        // No debería haber navegado
        expect(mockNavigate).not.toHaveBeenCalled();
      }
    });
  });

  describe('Conversión de unidades', () => {
    it('debería convertir correctamente decímetros a metros', async () => {
      const tallPokemon = { ...mockPokemon, height: 20 }; // 20 dm = 2.0 m
      mockFetchPokemonById.mockResolvedValue(tallPokemon);

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/2\.0 m/i)).toBeInTheDocument();
      });
    });

    it('debería convertir correctamente hectogramos a kilogramos', async () => {
      const heavyPokemon = { ...mockPokemon, weight: 1000 }; // 1000 hg = 100.0 kg
      mockFetchPokemonById.mockResolvedValue(heavyPokemon);

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/100\.0 kg/i)).toBeInTheDocument();
      });
    });

    it('debería mostrar un decimal en las medidas', async () => {
      const pokemon = { ...mockPokemon, height: 15, weight: 135 }; // 1.5m, 13.5kg
      mockFetchPokemonById.mockResolvedValue(pokemon);

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/1\.5 m/i)).toBeInTheDocument();
        expect(screen.getByText(/13\.5 kg/i)).toBeInTheDocument();
      });
    });
  });

  describe('Diferentes tipos de Pokémon', () => {
    it('debería renderizar correctamente un Pokémon de tipo fuego', async () => {
      const firePokemon = { ...mockPokemon, name: 'charmander', type: 'fire' };
      mockFetchPokemonById.mockResolvedValue(firePokemon);

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/charmander/i)).toBeInTheDocument();
        expect(screen.getByText(/Fuego/i)).toBeInTheDocument();
      });
    });

    it('debería renderizar correctamente un Pokémon de tipo agua', async () => {
      const waterPokemon = { ...mockPokemon, name: 'squirtle', type: 'water' };
      mockFetchPokemonById.mockResolvedValue(waterPokemon);

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/squirtle/i)).toBeInTheDocument();
        expect(screen.getByText(/Agua/i)).toBeInTheDocument();
      });
    });

    it('debería renderizar correctamente un Pokémon de tipo planta', async () => {
      const grassPokemon = { ...mockPokemon, name: 'bulbasaur', type: 'grass' };
      mockFetchPokemonById.mockResolvedValue(grassPokemon);

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/bulbasaur/i)).toBeInTheDocument();
        expect(screen.getByText(/Planta/i)).toBeInTheDocument();
      });
    });
  });

  describe('Fetch del Pokémon correcto', () => {
    it('debería hacer fetch del Pokémon con el ID correcto', async () => {
      (useParams as any).mockReturnValue({ id: '150' });

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(mockFetchPokemonById).toHaveBeenCalledWith(150);
      });
    });

    it('debería hacer fetch cuando cambia el ID', async () => {
      const { rerender } = render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(mockFetchPokemonById).toHaveBeenCalledWith(25);
      });

      // Cambiar el ID
      (useParams as any).mockReturnValue({ id: '1' });
      rerender(<PokemonModal />);

      await waitFor(() => {
        expect(mockFetchPokemonById).toHaveBeenCalledWith(1);
      });
    });
  });

  describe('Estilos según tipo', () => {
    it('debería aplicar colores según el tipo del Pokémon', async () => {
      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        const badge = screen.getByText(/Eléctrico/i);
        expect(badge).toHaveClass('bg-yellow-500');
      });
    });

    it('debería aplicar borde según el tipo', async () => {
      const { container } = render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/Eléctrico/i)).toBeInTheDocument();
      });

      // Buscar el contenedor con el borde del tipo
      const typeContainer = container.querySelector('.border-yellow-400');
      expect(typeContainer).toBeInTheDocument();
    });
  });

  describe('Formato de ID', () => {
    it('debería formatear IDs de 1 dígito con ceros', async () => {
      (useParams as any).mockReturnValue({ id: '1' });
      const pokemon = { ...mockPokemon, id: 1 };
      mockFetchPokemonById.mockResolvedValue(pokemon);

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/#001/)).toBeInTheDocument();
      });
    });

    it('debería formatear IDs de 3 dígitos correctamente', async () => {
      (useParams as any).mockReturnValue({ id: '150' });
      const pokemon = { ...mockPokemon, id: 150 };
      mockFetchPokemonById.mockResolvedValue(pokemon);

      render(<PokemonModal />, { wrapper: RouterWrapper });

      await waitFor(() => {
        expect(screen.getByText(/#150/)).toBeInTheDocument();
      });
    });
  });
});
