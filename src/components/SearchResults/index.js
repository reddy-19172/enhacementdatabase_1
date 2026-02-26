import {useEffect, useState} from 'react'
import MovieCard from '../MovieCard'

const API_KEY = 'YOUR_API_KEY'

const SearchResults = props => {
  const {location} = props
  const [movies, setMovies] = useState([])

  const query = new URLSearchParams(location.search).get('query')

  useEffect(() => {
    const fetchSearch = async () => {
      const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1`
      const response = await fetch(url)
      const data = await response.json()
      setMovies(data.results || [])
    }

    if (query) fetchSearch()
  }, [query])

  return (
    <div>
      {/* 🔥 CRITICAL FOR TEST */}
      <h1>Search Results</h1>

      <div>
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default SearchResults
