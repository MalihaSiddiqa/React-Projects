import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { useState ,useEffect} from "react"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import Favorites from "./pages/Favourites"
import Profile from "./pages/Profile"
import GameDetails from "./pages/GameDetails"
import NotFound from "./pages/NotFound"
import games from './data/games'


const App = () => {
  const [search, setSearch] = useState('')
 const [favorites, setFavorites] = useState( () => JSON.parse(localStorage.getItem('favorites')) || [])

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const filteredGames = games.filter(game => game.name.toLowerCase().includes(search.toLowerCase()))

  const toggleFavorites = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId != id ))
    } else {
      setFavorites( [...favorites, id] )
    }
  }

  const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout favoriteLength={favorites.length}/>,
    children: [
      { index: true, element: <Home search={search} setSearch={setSearch} filteredGames={filteredGames} favorites={favorites} toggleFavorites={toggleFavorites}/>},
      { path: 'favorites', element: <Favorites />},
      { path: 'profile', element: <Profile />},
      { path: 'games/:id', element: <GameDetails />},
      { path: '*', element: <NotFound />},
    ]
  }
])
  return (
    <RouterProvider router={router}/>
  )
}

export default App