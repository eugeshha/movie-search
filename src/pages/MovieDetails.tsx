import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchMovieDetails, clearMovieDetails } from '../features/movieDetails/movieDetailsSlice';
import { addToFavorites, removeFromFavorites } from '../features/favorites/favoritesSlice';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import './MovieDetails.css';

/** Страница деталей фильма. */
const MovieDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { movie, loading, error } = useAppSelector(
    (state) => state.movieDetails
  );
  const favorites = useAppSelector((state) => state.favorites.movies);
  const isFavorite = id ? favorites.some((f: { imdbID: string }) => f.imdbID === id) : false;

  useEffect(() => {
    if (id) {
      dispatch(fetchMovieDetails(id));
    }
    return () => {
      dispatch(clearMovieDetails());
    };
  }, [id, dispatch]);

  const handleFavoriteToggle = () => {
    if (movie && id) {
      if (isFavorite) {
        dispatch(removeFromFavorites(id));
      } else {
        dispatch(
          addToFavorites({
            imdbID: movie.imdbID,
            Title: movie.Title,
            Year: movie.Year,
            Type: movie.Type,
            Poster: movie.Poster,
          })
        );
      }
    }
  };

  if (loading) {
    return (
      <div className="movie-details-page">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="movie-details-page">
        <ErrorMessage message={error} />
        <button className="back-button" onClick={() => navigate('/')}>
          Вернуться на главную
        </button>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="movie-details-page">
        <ErrorMessage message="Фильм не найден" />
        <button className="back-button" onClick={() => navigate('/')}>
          Вернуться на главную
        </button>
      </div>
    );
  }

  return (
    <div className="movie-details-page">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Назад
      </button>
      <div className="movie-details">
        <div className="movie-details-poster">
          {movie.Poster && movie.Poster !== 'N/A' ? (
            <img src={movie.Poster} alt={movie.Title} />
          ) : (
            <div className="poster-placeholder">Нет постера</div>
          )}
        </div>
        <div className="movie-details-info">
          <div className="movie-details-header">
            <h1 className="movie-details-title">{movie.Title}</h1>
            <button
              className={`favorite-button ${isFavorite ? 'active' : ''}`}
              onClick={handleFavoriteToggle}
            >
              {isFavorite ? '❤️ В избранном' : '🤍 Добавить в избранное'}
            </button>
          </div>
          <div className="movie-details-meta">
            <span className="meta-item">Год: {movie.Year}</span>
            <span className="meta-item">Жанр: {movie.Genre}</span>
            <span className="meta-item">Длительность: {movie.Runtime}</span>
            {movie.imdbRating && movie.imdbRating !== 'N/A' && (
              <span className="meta-item rating">
                Рейтинг IMDb: {movie.imdbRating}
              </span>
            )}
          </div>
          {movie.Director && movie.Director !== 'N/A' && (
            <div className="movie-details-field">
              <strong>Режиссер:</strong> {movie.Director}
            </div>
          )}
          {movie.Actors && movie.Actors !== 'N/A' && (
            <div className="movie-details-field">
              <strong>Актеры:</strong> {movie.Actors}
            </div>
          )}
          {movie.Plot && movie.Plot !== 'N/A' && (
            <div className="movie-details-field">
              <strong>Сюжет:</strong>
              <p>{movie.Plot}</p>
            </div>
          )}
          {movie.Awards && movie.Awards !== 'N/A' && (
            <div className="movie-details-field">
              <strong>Награды:</strong> {movie.Awards}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
