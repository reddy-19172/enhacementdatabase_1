import {Link} from 'react-router-dom'

const MovieCard = ({movie}) => {
  const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`

  return (
    <div>
      <img src={imageUrl} alt={movie.title} />
      <p>{movie.title}</p>
      <p>{movie.vote_average}</p>

      <Link to={`/movie/${movie.id}`}>
        <button type="button">View Details</button>
      </Link>
    </div>
  )
}

export default MovieCard
