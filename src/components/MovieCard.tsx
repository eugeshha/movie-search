import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addToFavorites, removeFromFavorites } from '../features/favorites/favoritesSlice';
import type { MovieSearchResult } from '../types/movie';
import './MovieCard.css';

interface MovieCardProps {
  movie: MovieSearchResult;
}

/** Компонент карточки фильма с постером, названием и кнопкой избранного. */
const MovieCard = ({ movie }: MovieCardProps) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.favorites.movies);
  const isFavorite = favorites.some((f: MovieSearchResult) => f.imdbID === movie.imdbID);

  const handleClick = () => {
    navigate(`/movie/${movie.imdbID}`);
  };

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFromFavorites(movie.imdbID));
    } else {
      dispatch(addToFavorites(movie));
    }
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      <div className="movie-card-poster">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <img src={movie.Poster} alt={movie.Title} />
        ) : (
          <div className="movie-card-placeholder">Нет постера</div>
        )}
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteToggle}
          title={isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="movie-card-info">
        <h3 className="movie-card-title">{movie.Title}</h3>
        <div className="movie-card-meta">
          <span className="movie-card-year">{movie.Year}</span>
          <span className="movie-card-type">{movie.Type}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
