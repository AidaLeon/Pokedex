import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import axios from 'axios';
import { generateUniqueRandomIds, fetchPokemonById, fetchMultiplePokemon } from '../../services/api';

vi.mock('axios');
const mockedAxios = vi.mocked(axios);

describe('generateUniqueRandomIds', () => {
  it('debería generar el número correcto de IDs únicos', () => {
    const count = 30;
    const max = 1010;
    const ids = generateUniqueRandomIds(count, max);

    expect(ids).toHaveLength(count);
  });

  it('no debería tener IDs duplicados', () => {
    const count = 30;
    const max = 1010;
    const ids = generateUniqueRandomIds(count, max);

    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(count);
  });

  it('todos los IDs deberían estar en el rango de 1 a 1010', () => {
    const count = 30;
    const max = 1010;
    const ids = generateUniqueRandomIds(count, max);

    ids.forEach((id) => {
      expect(id).toBeGreaterThanOrEqual(1);
      expect(id).toBeLessThanOrEqual(max);
    });
  });

  it('debería generar diferentes conjuntos de IDs en llamadas diferentes', () => {
    const count = 30;
    const max = 1010;
    
    const ids1 = generateUniqueRandomIds(count, max);
    const ids2 = generateUniqueRandomIds(count, max);

    // Es extremadamente improbable que dos conjuntos aleatorios sean idénticos
    expect(ids1).not.toEqual(ids2);
  });

  it('debería funcionar con diferentes valores de count y max', () => {
    const ids1 = generateUniqueRandomIds(10, 100);
    expect(ids1).toHaveLength(10);
    expect(Math.max(...ids1)).toBeLessThanOrEqual(100);

    const ids2 = generateUniqueRandomIds(5, 50);
    expect(ids2).toHaveLength(5);
    expect(Math.max(...ids2)).toBeLessThanOrEqual(50);
  });
});

describe('fetchPokemonById', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debería obtener datos de un Pokémon correctamente', async () => {
    const mockApiResponse = {
      data: {
        id: 25,
        name: 'pikachu',
        sprites: {
          front_default: 'https://example.com/sprite/25.png',
          other: {
            'official-artwork': {
              front_default: 'https://example.com/artwork/25.png',
            },
          },
        },
        types: [{ type: { name: 'electric' } }],
        height: 4,
        weight: 60,
      },
    };

    mockedAxios.get.mockResolvedValueOnce(mockApiResponse);

    const pokemon = await fetchPokemonById(25);

    expect(pokemon).toEqual({
      id: 25,
      name: 'pikachu',
      urlImagen: 'https://example.com/artwork/25.png',
      sprite: 'https://example.com/sprite/25.png',
      type: 'electric',
      height: 4,
      weight: 60,
    });

    expect(mockedAxios.get).toHaveBeenCalledWith('https://pokeapi.co/api/v2/pokemon/25');
  });

  it('debería lanzar un error si falla la petición', async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error('Network error'));

    await expect(fetchPokemonById(999)).rejects.toThrow('Network error');
  });
});

describe('fetchMultiplePokemon', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('debería obtener múltiples Pokémon correctamente', async () => {
    const mockResponses = [
      {
        data: {
          id: 1,
          name: 'bulbasaur',
          sprites: {
            front_default: 'https://example.com/sprite/1.png',
            other: { 'official-artwork': { front_default: 'https://example.com/artwork/1.png' } },
          },
          types: [{ type: { name: 'grass' } }],
          height: 7,
          weight: 69,
        },
      },
      {
        data: {
          id: 4,
          name: 'charmander',
          sprites: {
            front_default: 'https://example.com/sprite/4.png',
            other: { 'official-artwork': { front_default: 'https://example.com/artwork/4.png' } },
          },
          types: [{ type: { name: 'fire' } }],
          height: 6,
          weight: 85,
        },
      },
    ];

    mockedAxios.get
      .mockResolvedValueOnce(mockResponses[0])
      .mockResolvedValueOnce(mockResponses[1]);

    const pokemon = await fetchMultiplePokemon([1, 4]);

    expect(pokemon).toHaveLength(2);
    expect(pokemon[0].name).toBe('bulbasaur');
    expect(pokemon[1].name).toBe('charmander');
  });

  it('debería lanzar un error si falla alguna petición', async () => {
    mockedAxios.get
      .mockResolvedValueOnce({
        data: {
          id: 1,
          name: 'bulbasaur',
          sprites: {
            front_default: 'https://example.com/sprite/1.png',
            other: { 'official-artwork': { front_default: 'https://example.com/artwork/1.png' } },
          },
          types: [{ type: { name: 'grass' } }],
          height: 7,
          weight: 69,
        },
      })
      .mockRejectedValueOnce(new Error('Network error'));

    await expect(fetchMultiplePokemon([1, 4])).rejects.toThrow('Network error');
  });
});
