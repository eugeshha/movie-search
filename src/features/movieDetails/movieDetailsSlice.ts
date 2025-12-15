import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { omdbApi } from '../../services/omdbApi';
import type { MovieDetails } from '../../types/movie';

interface MovieDetailsState {
  movie: MovieDetails | null;
  loading: boolean;
  error: string | null;
}

const initialState: MovieDetailsState = {
  movie: null,
  loading: false,
  error: null,
};

/** Асинхронный thunk для загрузки деталей фильма. */
export const fetchMovieDetails = createAsyncThunk(
  'movieDetails/fetch',
  async (imdbID: string, { rejectWithValue }) => {
    try {
      const movie = await omdbApi.getMovieDetails(imdbID);
      if (movie.Response === 'True') {
        return movie;
      } else {
        return rejectWithValue('Фильм не найден');
      }
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Ошибка при загрузке фильма'
      );
    }
  }
);

const movieDetailsSlice = createSlice({
  name: 'movieDetails',
  initialState,
  reducers: {
    clearMovieDetails: (state) => {
      state.movie = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovieDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.movie = action.payload;
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.movie = null;
      });
  },
});

export const { clearMovieDetails } = movieDetailsSlice.actions;
export default movieDetailsSlice.reducer;
