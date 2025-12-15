import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { MovieSearchResult } from '../../types/movie';

interface FavoritesState {
  movies: MovieSearchResult[];
}

const loadFavoritesFromStorage = (): MovieSearchResult[] => {
  try {
    const stored = localStorage.getItem('favoriteMovies');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveFavoritesToStorage = (movies: MovieSearchResult[]) => {
  try {
    localStorage.setItem('favoriteMovies', JSON.stringify(movies));
  } catch (error) {
    console.error('Ошибка при сохранении в localStorage:', error);
  }
};

const initialState: FavoritesState = {
  movies: loadFavoritesFromStorage(),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addToFavorites: (state, action: PayloadAction<MovieSearchResult>) => {
      const exists = state.movies.some((m) => m.imdbID === action.payload.imdbID);
      if (!exists) {
        state.movies.push(action.payload);
        saveFavoritesToStorage(state.movies);
      }
    },
    removeFromFavorites: (state, action: PayloadAction<string>) => {
      state.movies = state.movies.filter((m) => m.imdbID !== action.payload);
      saveFavoritesToStorage(state.movies);
    },
    loadFavorites: (state) => {
      state.movies = loadFavoritesFromStorage();
    },
  },
});

export const { addToFavorites, removeFromFavorites, loadFavorites } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;
