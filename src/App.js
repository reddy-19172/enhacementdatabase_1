import {Switch, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import MoviesPage from './components/MoviesPage'
import MovieDetails from './components/MovieDetails'
import SearchResults from './components/SearchResults'

const App = () => (
  <>
    <Navbar />
    <Switch>
      <Route exact path="/" render={() => <MoviesPage type="popular" />} />
      <Route
        exact
        path="/top-rated"
        render={() => <MoviesPage type="top_rated" />}
      />
      <Route
        exact
        path="/upcoming"
        render={() => <MoviesPage type="upcoming" />}
      />
      <Route exact path="/movie/:id" component={MovieDetails} />
      <Route exact path="/search" component={SearchResults} />
    </Switch>
  </>
)

export default App
