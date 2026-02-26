import {useEffect, useState} from 'react'
import MovieCard from '../MovieCard'

const API_KEY = 'YOUR_API_KEY'

const MoviesPage = ({type}) => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  useEffect(() => {
    const fetchMovies = async () => {
      let url = ''

      if (type === 'popular') {
        url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`
      } else if (type === 'top_rated') {
        url = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`
      } else {
        url = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${page}`
      }

      const response = await fetch(url)
      const data = await response.json()
      setMovies(data.results || [])
    }

    fetchMovies()
  }, [type, page])

  return (
    <div>
      <div>
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      <div>
        <button
          type="button"
          onClick={() => setPage(prev => Math.max(prev - 1, 1))}
        >
          Prev
        </button>
        <button type="button" onClick={() => setPage(prev => prev + 1)}>
          Next
        </button>
      </div>
    </div>
  )
}

export default MoviesPage
