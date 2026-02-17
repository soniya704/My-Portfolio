import React from 'react';
import { motion } from 'framer-motion'
import { skills } from '../assets/items';

export const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut' }}
      viewport={{ once: false, amount: 0.2 }}
      id='skill' className='py-20 bg-dark-100'
    >
      <div className='container mx-auto px-6'>
        <h2 className='text-4xl font-bold mb-4 text-center'>My <span className='text-blue-500'> Skills</span></h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-15'>Technologies I work with to bring ideas to life</p>

        <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto'>
          {skills.map((skill, index) => (
            <div className='bg-dark-300 rounded-2xl p-6 hover:translate-y-2 transition duration-400 cursor-pointer'>
              <div className='flex items-center mb-4'>
                 <h1 className='text-4xl text-blue-500 mr-6'>{skill.icon }</h1>
                <h3>{skill.title}</h3>
              </div>
              <p className='text-gray-400 mb-4'>{skill.description}</p>
              <div className='flex flex-wrap gap-2'>
                {skill.tags.map((tech) => (
                  <span key={tech} className='bg-dark-400 rounded-full px-3 text-sm py-1'>{tech}</span>

                ))}
              </div>

            </div>
          ))}

        </div>
      </div>

    </motion.div>
  )
}
