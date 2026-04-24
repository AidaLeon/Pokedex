import type { DatosPokemon } from '../../types/pokemon';

export const mockPokemon: DatosPokemon = {
  id: 25,
  name: 'pikachu',
  urlImagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png',
  sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
  type: 'electric',
  height: 4,
  weight: 60,
};

export const mockPokemonList: DatosPokemon[] = [
  {
    id: 1,
    name: 'bulbasaur',
    urlImagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png',
    sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png',
    type: 'grass',
    height: 7,
    weight: 69,
  },
  {
    id: 4,
    name: 'charmander',
    urlImagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png',
    sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png',
    type: 'fire',
    height: 6,
    weight: 85,
  },
  {
    id: 7,
    name: 'squirtle',
    urlImagen: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png',
    sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png',
    type: 'water',
    height: 5,
    weight: 90,
  },
];

export const createMockPokemonList = (count: number): DatosPokemon[] => {
  return Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    name: `pokemon-${index + 1}`,
    urlImagen: `https://example.com/pokemon/${index + 1}.png`,
    sprite: `https://example.com/sprite/${index + 1}.png`,
    type: 'normal',
    height: 10,
    weight: 100,
  }));
};
