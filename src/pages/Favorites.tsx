import { useAppSelector } from '../app/hooks';
import MovieCard from '../components/MovieCard';
import type { MovieSearchResult } from '../types/movie';
import './Favorites.css';

/** Страница избранных фильмов. */
const Favorites = () => {
  const favorites = useAppSelector((state) => state.favorites.movies);

  return (
    <div className="favorites-page">
      <h1 className="page-title">Избранные фильмы</h1>
      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <p>У вас пока нет избранных фильмов</p>
          <p className="empty-hint">Добавьте фильмы в избранное, чтобы они появились здесь</p>
        </div>
      ) : (
        <>
          <div className="favorites-count">
            Всего избранных: {favorites.length}
          </div>
          <div className="movies-grid">
            {favorites.map((movie: MovieSearchResult) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Favorites;
