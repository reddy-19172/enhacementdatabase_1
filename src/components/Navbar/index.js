import {Link, withRouter} from 'react-router-dom'
import {useState} from 'react'

const Navbar = props => {
  const {history} = props
  const [search, setSearch] = useState('')

  const onSearch = () => {
    if (search.trim() !== '') {
      history.push(`/search?query=${search}`)
    }
  }

  return (
    <nav>
      <h1>movieDB</h1>

      <div>
        <Link to="/">Popular</Link>
        <Link to="/top-rated">Top Rated</Link>
        <Link to="/upcoming">Upcoming</Link>
      </div>

      <div>
        {/* 🔥 CRITICAL CHANGE HERE */}
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button type="button" onClick={onSearch}>
          Search
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Navbar)
