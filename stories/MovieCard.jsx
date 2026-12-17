import './movie-card.css';

export const MovieCard = ({
  title = 'Inception',
  year = '2010',
  rating = '8.8',
  genre = 'Sci-Fi',
  posterUrl = '',
  description = 'A mind-bending science fiction movie.',
}) => {
  return (
    <div className="movie-card">
      {posterUrl ? (
        <img
          className="movie-card-poster"
          src={posterUrl}
          alt={`${title} poster`}
        />
      ) : (
        <div className="movie-card-placeholder">
          Movie Poster
        </div>
      )}

      <div className="movie-card-content">
        <h3>{title}</h3>

        <div className="movie-card-info">
          <span>{year}</span>
          <span>⭐ {rating}</span>
          <span>{genre}</span>
        </div>

        <p>{description}</p>
      </div>
    </div>
  );
};
