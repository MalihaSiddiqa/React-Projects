import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { FavoritesContext } from '../context/FavoritesContext'
import { useContext } from 'react'

const GameCard = ({ game}) => {
  const {favorites,toggleFavorites}=useContext(FavoritesContext)

  const isFavorite=favorites.includes(game.id)
    return(
    <div className='rounded-lg bg-white boredr boredr-gray-100 overflow-hidden dark:border-slate-800 dark:bg-slate-950 dark:text-white '>
      {/* implement fallback image as assignment, dont use || operator as it will fail */}
        <img src={game.image} 
        onError={(e)=>{ e.currentTarget.src='/onErrorImg.jpg' } }
        alt={game.name} 
        className='w-full' 
        />
        <div className='p-6'>
            <h2 className='font-bold text-black dark:text-white '>{game.name}</h2>
            <p className='text-sm text-gray-500 dark:text-white '>{game.genre}</p>
            <div className='mt-3 flex gap-2'>
              <Link
                  to={`/games/${game.id}`}
                  className='inline-block rounded-lg bg-orange-500 px-4 py-2 text-sm text-white hover:bg-orange-600'
                  >
                  View details
              </Link>


              {/* <button>Add to favorites</button> */}
              <button 
                className={isFavorite
                  ? 'border border-gray-300 px-4 py-2 hover:bg-orange-100 rounded-lg dark:border-gray-800' 
                  : 'border border-gray-300 px-4 py-2 rounded-lg dark:border-slate-800'
                }
                onClick={() => toggleFavorites(game.id)}
                >
             { /*Favorite ? 'Remove favorite' : 'Add to favorite' */}
             <Heart 
             className={isFavorite ? 'fill-orange-500 text-orange-500 cursor-pointer':'text-gray-400 cursor-pointer '}/>
              </button>
              
            </div>
        </div>
    </div>
  )
}

export default GameCard