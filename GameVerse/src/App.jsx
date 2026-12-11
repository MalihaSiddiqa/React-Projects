import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { useState ,useEffect} from "react"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import Favorites from "./pages/Favourites"
import Profile from "./pages/Profile"
import GameDetails from "./pages/GameDetails"
import NotFound from "./pages/NotFound"
import games from './data/games'
import { useContext } from "react"
import {FavoritesContext}  from "./context/FavoritesContext"
const App = () => {
    const {favorites,toggleFavorites}=useContext(FavoritesContext)
    const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout/>,
    children: [
      { index: true, element: <Home search={search} setSearch={setSearch} filteredGames={filteredGames}/>},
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