import React from 'react'
import { motion } from 'framer-motion'
import { projects } from '../assets/items'
import { ProjectCard } from './ProjectCard'
import { IoMdArrowForward } from "react-icons/io";


export const Work = () => {


    
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            id='work' className='py-20 bg-dark-100'
        >
            <div className='container mx-auto px-6'>
                <h2 className='text-4xl font-bold text-center mb-4'>My
                    <span className='text-blue-500'> Projects </span></h2>
                <p className='text-gray-400 max-w-2xl mx-auto mb-16 text-center'>A selection of my recent work</p>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto '>
                    {/* prjects */}

                    {projects.map((project, index) => (
                        <ProjectCard key={index} {...project}/>

                    ))}

                </div>

                <div className='text-center mt-12'>
                    <a href='#' className='font-medium rounded-lg inline-flex items-center border border-blue-500 px-6 py-3 hover:bg-blue-800' >
                        <span>View more projects</span>
                        <IoMdArrowForward className='ml-4 text-xl'/>
                    </a>
                </div>

            </div>

        </motion.div>
    )
}
