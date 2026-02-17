import React, { useState } from 'react'
import { HiOutlineMenu } from "react-icons/hi";
import { RxCross2 } from "react-icons/rx";

export const Navbar = () => {

  const [showMenu, setShowMenu] = useState(false)
  return (
    <nav className='fixed w-full z-50 bg-dark-100/80 backdrop-blur-sm px-8 py-4'>
      <div className='container mx-auto flex items-center justify-between'>
        <div>
          <a href='#' className='text-white font-bold text-2xl'>My
            <span className='text-blue-800'> Portfolio </span>
            <div className='w-4 h-4 bg-blue-800 rounded-full'></div>
          </a>
        </div>

        <div className='hidden md:flex space-x-10'>
          <a href='#home' className='text-white/80 transition duration-400 hover:text-blue-500 relative group'>
            <span>Home</span>
            <span className='absolute w-0 h-0.5 bg-blue-500 group-hover:w-full left-0 -bottom-1 transition-all duration-400'></span>
          </a>

          <a href='#about' className='text-white/80 transition duration-400 hover:text-blue-500 relative group'>
            <span>About</span>
            <span className='absolute w-0 h-0.5 bg-blue-500 group-hover:w-full left-0 -bottom-1 transition-all duration-400'></span>
          </a>

          <a href='#skill' className='text-white/80 transition duration-400 hover:text-blue-500 relative group'>
            <span>Skills</span>
            <span className='absolute w-0 h-0.5 bg-blue-500 group-hover:w-full left-0 -bottom-1 transition-all duration-400'></span>
          </a>
          <a href='#work' className='text-white/80 transition duration-400 hover:text-blue-500 relative group'>
            <span>Work</span>
            <span className='absolute w-0 h-0.5 bg-blue-500 group-hover:w-full left-0 -bottom-1 transition-all duration-400'></span>
          </a>
          <a href='#contact' className='text-white/80 transition duration-400 hover:text-blue-500 relative group'>
            <span>Contact me</span>
            <span className='absolute w-0 h-0.5 bg-blue-500 group-hover:w-full left-0 -bottom-1 transition-all duration-400'></span>
          </a>
        </div>

        {/* for moblle screen button first this design for mobile  */}
        <div className='md:hidden'>
          {showMenu ? <RxCross2 onClick={() => setShowMenu(!showMenu)} /> : <HiOutlineMenu onClick={() => setShowMenu(!showMenu)} />}

        </div>
      </div>

      {/* for show menu in mobile screen */}

      {
        showMenu && (
          <div className='md:hidden mt-2 h-screen bg-blue-950 space-y-4 flex flex-col p-4 rounded-lg text-center justify-center gap-10'>
            <a href='#home' className='text-white/80 transition duration-400 hover:text-blue-500 relative group text-2xl' onClick={() => setShowMenu(!showMenu)} >
              <span>Home</span>

            </a>

            <a href='#about' className='text-white/80 transition duration-400 hover:text-blue-500 relative group text-2xl' onClick={() => setShowMenu(!showMenu)} >
              <span>About</span>

            </a>

            <a href='#skill' className='text-white/80 transition duration-400 hover:text-blue-500 relative group text-2xl' onClick={() => setShowMenu(!showMenu)} >
              <span>Skills</span>

            </a>
            <a href='#work' className='text-white/80 transition duration-400 hover:text-blue-500 relative group text-2xl'
              onClick={() => setShowMenu(!showMenu)} >
              <span>Work</span>

            </a>
            <a href='#contact' className='text-white/80 transition duration-400 hover:text-blue-500 relative group text-2xl'
              onClick={() => setShowMenu(!showMenu)} >
              <span>Contact me</span>
            </a>
          </div>
        )
      }
    </nav>
  )
}
