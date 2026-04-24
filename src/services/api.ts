import axios from 'axios';
import type { DatosPokemon } from '../types/pokemon';

const API_BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

// Función para generar 30 IDs únicos aleatorios entre 1 y 1010
export const generateUniqueRandomIds = (count: number, max: number): number[] => {
  const ids = new Set<number>();
  
  while (ids.size < count) {
    const randomId = Math.floor(Math.random() * max) + 1;
    ids.add(randomId);
  }
  
  return Array.from(ids);
};

// Función para obtener un Pokémon por ID
export const fetchPokemonById = async (id: number): Promise<DatosPokemon> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    const data = response.data;
    
    return {
      id: data.id,
      name: data.name,
      urlImagen: data.sprites.other['official-artwork'].front_default,
      sprite: data.sprites.front_default,
      type: data.types[0].type.name,
      height: data.height,
      weight: data.weight,
    };
  } catch (error) {
    console.error(`Error fetching pokemon ${id}:`, error);
    throw error;
  }
};

// Función para obtener múltiples Pokémon
export const fetchMultiplePokemon = async (ids: number[]): Promise<DatosPokemon[]> => {
  try {
    const promises = ids.map(id => fetchPokemonById(id));
    return await Promise.all(promises);
  } catch (error) {
    console.error('Error fetching multiple pokemon:', error);
    throw error;
  }
};
