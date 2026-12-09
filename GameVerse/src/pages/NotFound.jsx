import React from 'react'
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <main className='mx-auto max-w-3xl p-4'>
      <div className='bg-white p-6 rounded-lg border border-gray-200 dark:border-slate-800 dark:bg-slate-950'>
        <h1 className='text-2xl font-bold text-gray-900 dark:text-gray-300'>Page not found</h1>
        <p className='text-gray-700 mt-2 dark:text-gray-400'>There is no page at this address, find your way back home below!</p>
        <Link to={'/'}
          className='bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 mt-4 inline-block font-semibold rounded-lg'
        >
          Go Home
        </Link>
      </div>
    </main>
  )
}

export default NotFound