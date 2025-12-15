import { getApiKey, API_BASE_URL } from '../config/api';
import type { SearchResponse, MovieDetails } from '../types/movie';

export const omdbApi = {
  /** Поиск фильмов по названию. */
  async searchMovies(searchTerm: string): Promise<SearchResponse> {
    const apiKey = getApiKey();
    const response = await fetch(
      `${API_BASE_URL}/?apikey=${apiKey}&s=${encodeURIComponent(searchTerm)}`
    );

    if (!response.ok) {
      throw new Error('Ошибка при загрузке данных');
    }

    const data = await response.json();
    return data;
  },

  /** Получить детальную информацию о фильме по ID. */
  async getMovieDetails(imdbID: string): Promise<MovieDetails> {
    const apiKey = getApiKey();
    const response = await fetch(
      `${API_BASE_URL}/?apikey=${apiKey}&i=${encodeURIComponent(imdbID)}`
    );

    if (!response.ok) {
      throw new Error('Ошибка при загрузке данных');
    }

    const data = await response.json();
    return data;
  },
};
