import { useState, useEffect } from 'react'
import GameCard from '../components/GameCard'
import games from '../data/games.js'

const Home = () => {
    const [search, setSearch] = useState('')
    const filteredGames = games.filter(game => game.name.toLowerCase().includes(search.toLowerCase()))
  return (
    <main className='mx-auto max-w-6xl p-4 dark:bg-slate-950 dark:text-white dark:border-slate-800'>
        <h1 className='mb-3 text-4xl font-bold text-black dark:text-white'>All games</h1>

        <input 
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder='Search games...'
          className='mb-4 w-full rounded-lg border border-gray-300 dark:bg-slate-950 dark:text-white dark:border-slate-800 bg-white px-4 py-2 focus:border-orange-500 focus:outline-none '
        />
        {
          (filteredGames.length == 0) && (
            <p className='bg-white border border-gray-100 p-6 rounded-lg text-gray-700'>No games match your search.</p>
          )
        }

        <div className='grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3'>
            {
                filteredGames.map(game => (
                    <GameCard key={game.id} game={game} />
                ))
            }
        </div>
    </main>
  )
}

export default Home