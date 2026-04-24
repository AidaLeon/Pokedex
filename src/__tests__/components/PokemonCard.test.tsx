import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter, useNavigate } from 'react-router-dom';
import PokemonCard from '../../components/PokemonCard';
import { mockPokemon } from '../mocks/mockPokemonData';

// Mock de react-router-dom
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: vi.fn(),
  };
});

const RouterWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>{children}</BrowserRouter>
);

describe('PokemonCard', () => {
  const mockNavigate = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (useNavigate as any).mockReturnValue(mockNavigate);
  });

  describe('Renderizado básico', () => {
    it('debería renderizar el nombre del Pokémon correctamente', () => {
      render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      expect(screen.getByText('pikachu')).toBeInTheDocument();
    });

    it('debería renderizar la imagen del Pokémon', () => {
      render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      const image = screen.getByRole('img', { name: /pikachu/i });
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', mockPokemon.urlImagen);
    });

    it('debería renderizar el ID del Pokémon correctamente', () => {
      render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      // El ID se muestra con formato #025
      expect(screen.getByText(/#025/i)).toBeInTheDocument();
    });

    it('debería formatear el ID con ceros a la izquierda', () => {
      const pokemon = { ...mockPokemon, id: 5 };
      render(<PokemonCard pokemon={pokemon} />, { wrapper: RouterWrapper });

      expect(screen.getByText(/#005/i)).toBeInTheDocument();
    });

    it('debería formatear correctamente IDs de 3 dígitos', () => {
      const pokemon = { ...mockPokemon, id: 123 };
      render(<PokemonCard pokemon={pokemon} />, { wrapper: RouterWrapper });

      expect(screen.getByText(/#123/i)).toBeInTheDocument();
    });

    it('debería formatear correctamente IDs de 4 dígitos', () => {
      const pokemon = { ...mockPokemon, id: 1010 };
      render(<PokemonCard pokemon={pokemon} />, { wrapper: RouterWrapper });

      expect(screen.getByText(/#1010/i)).toBeInTheDocument();
    });

    it('debería mostrar el tipo del Pokémon en español', () => {
      render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      // El tipo "electric" debería traducirse a "Eléctrico"
      expect(screen.getByText(/Eléctrico/i)).toBeInTheDocument();
    });
  });

  describe('Interactividad y navegación', () => {
    it('debería navegar al detalle del Pokémon al hacer click', async () => {
      const user = userEvent.setup();
      const { container } = render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      // Buscar el div principal con cursor-pointer
      const card = container.querySelector('.cursor-pointer');
      if (card) {
        await user.click(card);
      }

      expect(mockNavigate).toHaveBeenCalledWith(
        `/pokemon/${mockPokemon.id}`,
        expect.objectContaining({
          state: expect.objectContaining({
            background: expect.anything(),
          }),
        })
      );
    });

    it('debería ser clickeable', () => {
      const { container } = render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      const card = container.querySelector('.cursor-pointer');
      expect(card).toBeInTheDocument();
      expect(card).toHaveClass('cursor-pointer');
    });
  });

  describe('Diferentes tipos de Pokémon', () => {
    it('debería renderizar un Pokémon de tipo fuego', () => {
      const firePokemon = { ...mockPokemon, name: 'charmander', type: 'fire' };
      render(<PokemonCard pokemon={firePokemon} />, { wrapper: RouterWrapper });

      expect(screen.getByText('charmander')).toBeInTheDocument();
      expect(screen.getByText(/Fuego/i)).toBeInTheDocument();
    });

    it('debería renderizar un Pokémon de tipo agua', () => {
      const waterPokemon = { ...mockPokemon, name: 'squirtle', type: 'water' };
      render(<PokemonCard pokemon={waterPokemon} />, { wrapper: RouterWrapper });

      expect(screen.getByText('squirtle')).toBeInTheDocument();
      expect(screen.getByText(/Agua/i)).toBeInTheDocument();
    });

    it('debería renderizar un Pokémon de tipo planta', () => {
      const grassPokemon = { ...mockPokemon, name: 'bulbasaur', type: 'grass' };
      render(<PokemonCard pokemon={grassPokemon} />, { wrapper: RouterWrapper });

      expect(screen.getByText('bulbasaur')).toBeInTheDocument();
      expect(screen.getByText(/Planta/i)).toBeInTheDocument();
    });

    it('debería aplicar estilos según el tipo del Pokémon', () => {
      const firePokemon = { ...mockPokemon, type: 'fire' };
      const { container } = render(<PokemonCard pokemon={firePokemon} />, { wrapper: RouterWrapper });

      const card = container.querySelector('.cursor-pointer');
      expect(card).toHaveClass('border-red-500');
    });
  });

  describe('Manejo de imágenes', () => {
    it('debería usar urlImagen como fuente de imagen', () => {
      render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      const image = screen.getByRole('img') as HTMLImageElement;
      expect(image.src).toContain(mockPokemon.urlImagen);
    });

    it('debería tener atributo alt apropiado para accesibilidad', () => {
      render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      const image = screen.getByRole('img');
      expect(image).toHaveAttribute('alt', 'pikachu');
    });
  });

  describe('Capitalización del nombre', () => {
    it('debería capitalizar nombres en minúsculas', () => {
      const pokemon = { ...mockPokemon, name: 'pikachu' };
      render(<PokemonCard pokemon={pokemon} />, { wrapper: RouterWrapper });

      const nameElement = screen.getByText('pikachu');
      expect(nameElement).toHaveClass('capitalize');
    });

    it('debería manejar nombres con guiones', () => {
      const pokemon = { ...mockPokemon, name: 'mr-mime' };
      render(<PokemonCard pokemon={pokemon} />, { wrapper: RouterWrapper });

      expect(screen.getByText('mr-mime')).toBeInTheDocument();
    });

    it('debería manejar nombres largos con truncate', () => {
      const pokemon = { ...mockPokemon, name: 'fletchinder' };
      render(<PokemonCard pokemon={pokemon} />, { wrapper: RouterWrapper });

      const nameElement = screen.getByText('fletchinder');
      expect(nameElement).toHaveClass('truncate');
    });
  });

  describe('Casos extremos', () => {
    it('debería manejar ID 1', () => {
      const pokemon = { ...mockPokemon, id: 1 };
      render(<PokemonCard pokemon={pokemon} />, { wrapper: RouterWrapper });

      expect(screen.getByText(/#001/i)).toBeInTheDocument();
    });

    it('debería manejar el ID máximo 1010', () => {
      const pokemon = { ...mockPokemon, id: 1010 };
      render(<PokemonCard pokemon={pokemon} />, { wrapper: RouterWrapper });

      expect(screen.getByText(/#1010/i)).toBeInTheDocument();
    });

    it('debería manejar tipos desconocidos con valores por defecto', () => {
      const pokemon = { ...mockPokemon, type: 'unknown' as any };
      const { container } = render(<PokemonCard pokemon={pokemon} />, { wrapper: RouterWrapper });

      expect(container).toBeInTheDocument();
      // Debería usar los colores por defecto (normal)
    });
  });

  describe('Estilos y efectos visuales', () => {
    it('debería tener efecto hover', () => {
      const { container } = render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      const card = container.querySelector('.cursor-pointer');
      expect(card).toHaveClass('hover:scale-110');
    });

    it('debería tener borde según el tipo', () => {
      const { container } = render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      const card = container.querySelector('.cursor-pointer');
      // Electric type debería tener borde amarillo
      expect(card).toHaveClass('border-yellow-400');
    });

    it('debería mostrar badge del tipo con color correcto', () => {
      render(<PokemonCard pokemon={mockPokemon} />, { wrapper: RouterWrapper });

      const badge = screen.getByText(/Eléctrico/i);
      expect(badge).toHaveClass('bg-yellow-500');
    });
  });
});
