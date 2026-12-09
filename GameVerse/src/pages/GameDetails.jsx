import { useParams, Link } from 'react-router-dom'
import games from '../data/games'

const GameDetails = () => {
    const { id } = useParams()
    const game = games.find(g => g.id ==id)

    if (!game) {
        return (
            <main className='mx-auto max-w-3xl p-4 dark:bg-slate-950 dark:text-white '>
                <Link to='/' className='font-semibold text-orange-500 hover:text-orange-600'>Back</Link>
                <p className='mt-4 rounded-lg border border-gray-200 bg-white p-6 text-gray-700'>Game not found</p>
            </main>
        )
    }

  return (
    <main className='mx-auto max-w-3xl p-4 dark:bg-slate-950 dark:text-white '>
        <Link to={'/'} className='font-semibold text-orange-500 hover:text-orange-600'>Back</Link>

        <div className='mt-4 rounded-lg border border-gray-200 bg-white overflow-hidden dark:bg-slate-950 dark:text-white dark:border-slate-800 '>
            {/* add a fallback placeholder image for game card */}
            <img src={game.image} alt={game.name} className='w-full'/>
            <div className='p-6'>
               <h1 className='font-bold text-2xl text-gray-900 dark:text-white'>{game.name}</h1> 
               <p className='text-gray-600 dark:text-white'>{game.genre}</p>
               <p className='text-gray-700 dark:text-white'>{game.description}</p>
               <a 
                    className='bg-orange-500 hover:bg-orange-600 mt-6 inline-block rounded-lg text-white px-4 py-2' 
                    href={game.website}
                    target='_blank'
                >Visit website</a>
            </div>
        </div>
    </main>
  )
}

export default GameDetails