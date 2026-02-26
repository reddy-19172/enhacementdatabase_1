import {useEffect, useState} from 'react'

const API_KEY = 'YOUR_API_KEY'

const MovieDetails = props => {
  const {
    match: {params},
  } = props
  const {id} = params

  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])

  useEffect(() => {
    const fetchDetails = async () => {
      const movieRes = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`,
      )
      const movieData = await movieRes.json()

      const castRes = await fetch(
        `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
      )
      const castData = await castRes.json()

      setMovie(movieData)
      setCast(castData.cast || [])
    }

    fetchDetails()
  }, [id])

  if (!movie) return <p>Loading...</p>

  return (
    <div>
      <h2>{movie.title}</h2>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <p>{movie.vote_average}</p>
      <p>{movie.runtime}</p>
      <p>{movie.release_date}</p>
      <p>{movie.overview}</p>

      <h3>Cast</h3>
      <div>
        {cast.map(member => (
          <div key={member.id}>
            {member.profile_path && (
              <img
                src={`https://image.tmdb.org/t/p/w200${member.profile_path}`}
                alt={member.original_name}
              />
            )}
            <p>{member.original_name}</p>
            <p>{member.character}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieDetails
