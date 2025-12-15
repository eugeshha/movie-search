import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { omdbApi } from '../../services/omdbApi';
import type { MovieSearchResult } from '../../types/movie';

interface MoviesState {
  searchResults: MovieSearchResult[];
  searchTerm: string;
  loading: boolean;
  error: string | null;
  totalResults: number;
}

const initialState: MoviesState = {
  searchResults: [],
  searchTerm: '',
  loading: false,
  error: null,
  totalResults: 0,
};

/** Асинхронный thunk для поиска фильмов. */
export const searchMovies = createAsyncThunk(
  'movies/search',
  async (searchTerm: string, { rejectWithValue }) => {
    try {
      const response = await omdbApi.searchMovies(searchTerm);
      if (response.Response === 'True' && response.Search) {
        return {
          results: response.Search,
          totalResults: parseInt(response.totalResults || '0', 10),
        };
      } else {
        return rejectWithValue(response.Error || 'Фильмы не найдены');
      }
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка при поиске фильмов'
      );
    }
  }
);

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    clearSearch: (state) => {
      state.searchResults = [];
      state.searchTerm = '';
      state.error = null;
      state.totalResults = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload.results;
        state.totalResults = action.payload.totalResults;
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.searchResults = [];
        state.totalResults = 0;
      });
  },
});

export const { setSearchTerm, clearSearch } = moviesSlice.actions;
export default moviesSlice.reducer;
