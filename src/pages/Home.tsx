import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { searchMovies, setSearchTerm } from '../features/movies/moviesSlice';
import type { MovieSearchResult } from '../types/movie';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import './Home.css';

/** Главная страница с поиском фильмов. */
const Home = () => {
  const dispatch = useAppDispatch();
  const { searchResults, searchTerm, loading, error } = useAppSelector(
    (state) => state.movies
  );

  const [localSearchTerm, setLocalSearchTerm] = useState('');

  useEffect(() => {
    setLocalSearchTerm(searchTerm);
  }, [searchTerm]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearchTerm.trim()) {
      dispatch(setSearchTerm(localSearchTerm.trim()));
      dispatch(searchMovies(localSearchTerm.trim()));
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(e);
    }
  };

  return (
    <div className="home">
      <div className="search-section">
        <h1 className="page-title">Поиск фильмов</h1>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Введите название фильма..."
            value={localSearchTerm}
            onChange={(e) => setLocalSearchTerm(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Поиск...' : 'Найти'}
          </button>
        </form>
      </div>

      <div className="results-section">
        {loading && <LoadingSpinner />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && searchResults.length === 0 && searchTerm && (
          <div className="no-results">
            <p>Фильмы не найдены</p>
          </div>
        )}
        {!loading && !error && searchResults.length > 0 && (
          <>
            <div className="results-header">
              <h2>Результаты поиска</h2>
            </div>
            <div className="movies-grid">
              {searchResults.map((movie: MovieSearchResult) => (
                <MovieCard key={movie.imdbID} movie={movie} />
              ))}
            </div>
          </>
        )}
        {!loading && !error && !searchTerm && (
          <div className="welcome-message">
            <p>Введите название фильма для поиска</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
