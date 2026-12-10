import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
      <div className='h-20 w-full bg-gray-700 flex justify-between items-center px-10 '>
          <h2 className='text-3xl text-white font-serif'>LIBAAZ</h2>

          <div className='flex gap-10 text-white'>
              <Link to='/men'>Men</Link>
              <Link to='/women'>Women</Link>
              <Link to='about'>About</Link>
              <Link to='contact'>Contact Us</Link>
          </div>
    </div>
  )
}

export default Navbar