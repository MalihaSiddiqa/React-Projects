import { FavoritesContext} from "./FavoritesContext";
import useLocalStorage from '../hooks/useLocalStorage.js'

const FavoriteProvider = ({children}) => {

    const [favorites, setFavorites] = useLocalStorage('favorites',[])
    const toggleFavorites = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId != id ))
    } else {
      setFavorites( [...favorites, id] )
    }
  }
  return (
    <FavoritesContext.Provider value={{favorites,toggleFavorites}}>
      {children}
    </FavoritesContext.Provider>
  )
}

export default FavoriteProvider
