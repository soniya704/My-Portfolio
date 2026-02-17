import React from 'react'
import { motion } from 'framer-motion'
import { item } from '../assets/items'

export const Hero = () => {

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
      id='home' className='flex items-center pt-20 pb-16 bg-gradient-to-r 
    from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a] min-h-screen'
    >
      <div className='container flex items-center mx-auto flex-col md:flex-row px-6 justify-between'>
        {/* left side container*/}
        <div className='md:w-1/2 mb-10 md:mb-0'>
          <h1 className='text-4xl md:text-6xl font-bold mb-4'>Hi, I'm
            <span className='text-blue-500'> Soniya Gupta </span></h1>
          <h2 className='text-2xl md:text-4xl mb-6 font-semibold typewriter '>Fronted Developer</h2>
          <p className='text-lg text-gray-400 mb-8'>i create stuning Web Pages with modern technologies and innovative design</p>
          <div className='flex space-x-4'>
            <a href='#work' className='bg-blue-700 font-medium px-6 py-3 hover:bg-blue-800 rounded-lg transition duration-400'>View work</a>
            <a href='#contact' className='border border-blue-700 font-medium px-6 py-3 rounded-lg transition duration-400 hover:bg-blue-800'>Contact me</a>
          </div>

        </div>
        {/* right side container*/}

        <div className='md:w-1/2 flex justify-center'>
          <div className='w-64 h-64 md:w-80 md:h-80'>
            <div className='inset-0 rounded-full bg-gradient-to-r from-blue-800 to-pink opacity-70'>
              <motion.img
                animate={{ y: [0, -20, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: 'loop',
                  ease: 'easeInOut'
                }}
                src={item.profileimg} alt='profile' className='relative w-75 h-75 rounded-full md:w-80 md:h-80 object-cover z-10' />
            </div>
          </div>
        </div>

      </div>

    </motion.div>
  )
}
