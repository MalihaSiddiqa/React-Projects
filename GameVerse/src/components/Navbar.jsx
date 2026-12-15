import { Link, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react';
import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';
import useLocalStorage from '../hooks/useLocalStorage';

const navClasses = ({ isActive }) => {
    if (isActive)
        return 'relative border-b-2 border-orange-500 text-orange-500 font-semibold pb-1'
    else
        return 'relative pb-1 font-semibold text-gray-600 hover:text-gray-900 dark:text-white dark:hover:text-slate-500'
} 

const Navbar = () => {
const {favorites}=useContext(FavoritesContext)
const [darkMode, setDarkMode] = useLocalStorage('theme',false)

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <nav className='border-b border-gray-200 dark:bg-slate-950 dark:text-white dark:border-slate-800'>
  <div className='mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 p-3 sm:flex-nowrap sm:gap-4 sm:p-4'>
    <Link to='/' className='text-lg font-bold sm:text-xl'>
      Game<span className='text-orange-500'>Verse</span>
    </Link>

    <div className='flex items-center gap-3 text-sm sm:gap-6 sm:text-base'>
      <NavLink to='/' className={navClasses}>Home</NavLink>
      <NavLink to='/favorites' className={navClasses}>
        Favorites
        {favorites.length > 0 && (
          <span className='absolute -top-2 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white'>
            {favorites.length}
          </span>
        )}
      </NavLink>
      <NavLink to='/profile' className={navClasses}>Profile</NavLink>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className='whitespace-nowrap rounded-md bg-orange-500 px-2.5 py-1 text-xs font-semibold text-white cursor-pointer sm:px-3 sm:text-sm'
      >
        {darkMode ? 'Light' : 'Dark'}
      </button>
    </div>
  </div>
</nav>
  )
}

export default Navbar