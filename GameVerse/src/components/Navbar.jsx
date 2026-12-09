import { Link, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

const Navbar = ({favoriteCount}) => {
    const [darkMode, setDarkMode] = useLocalStorage('theme',false)

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

const navClasses = ({ isActive }) => {
    if (isActive)
        return 'relative border-b-2 border-orange-500 text-orange-500 font-semibold pb-1'
    else
        return 'relative pb-1 font-semibold text-gray-600 hover:text-gray-900 dark:text-white dark:hover:text-slate-500'
}
  return (
    <nav className='border-b border-gray-200 dark:bg-slate-950 dark:text-white dark:border-slate-800'>
        <div className='mx-auto flex max-w-6xl items-center justify-between gap-4 p-4'>
            <Link to='/' className='text-xl font-bold'>
                Game<span className='text-orange-500'>Verse</span>
            </Link>

            <div className='flex gap-6'>
                <NavLink to='/' className={navClasses}>Home</NavLink>
                <NavLink to='/favorites' className={navClasses}>
                Favorites
                 {favoriteCount > 0 && (
                    <span className='absolute -top-2 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white'>
                       {favoriteCount}
                    </span>
                 )}
                </NavLink>
                <NavLink to='/profile' className={navClasses}>Profile</NavLink>
                <button
                 onClick={() => setDarkMode(!darkMode)}
                className="whitespace-nowrap rounded-md bg-orange-500 text-white font-semibold px-2.5 py-1 cursor-pointer"
                >
               {darkMode ? 'Light' : 'Dark'}
               </button>
            </div>
        </div>
    </nav>
  )
}

export default Navbar