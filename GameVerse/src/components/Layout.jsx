import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

// there needs to be three things in layout, that is navbar, content (outlet), footer
const Layout = ({favoriteLength}) => {
  return (
    <div className='flex flex-col min-h-screen bg-gray-50 dark:bg-slate-950 dark:text-white'>
        <Navbar favoriteCount={favoriteLength}/>
        <div className='flex-1'>
            <Outlet />
        </div>
        <Footer/>
    </div>
  )
}

export default Layout