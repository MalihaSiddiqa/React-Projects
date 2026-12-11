import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import GameCard from '../components/GameCard'
import games from '../data/games.js'
import useLocalStorage from '../hooks/useLocalStorage.js'

const Favorites = () => {
  const [favorites, setFavorites] = useLocalStorage('favorites' || [])

  const favoriteGames = games.filter(game => favorites.includes(game.id))

  const removeFavorites = (id) => {
    setFavorites(favorites.filter(favId => favId != id))
  }

  return (
    <main className='mx-auto max-w-6xl p-4 dark:bg-slate-950 dark:text-white dark:border-slate-800'>
      <h1 className='font-bold text-4xl mb-3'>Favorites</h1>

      {
        favoriteGames.length == 0 ? (
            <div className='rounded-lg bg-white border border-gray-100 text-gray-700 p-6 dark:bg-slate-950 dark:text-white dark:border-slate-800'>
              <p>No favorite games yet.</p>
              <Link to={'/'} className='mt-2 inline-block font-semibold text-orange-600 hover:text-orange-700'>Browse games</Link>
            </div>
        ) : (
            <div className='grid gap-4 lg:grid-cols-3'>
              {
                favoriteGames.map(game => (
                  <GameCard game={game} key={game.id} isFavorite={true} toggleFavorites={removeFavorites}/>
                ))
              }
            </div>
        )
      }
    </main>
  )
}

export default Favorites