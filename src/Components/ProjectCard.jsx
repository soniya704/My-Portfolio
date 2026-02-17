import React from 'react'

export const ProjectCard = ({ title, description, image, tech }) => {
    return (
        <div className='bg-dark-300 rounded-2xl overflow-hidden hover:translate-y-2 transition duration-400 cursor-pointer'>
            <img src={image} alt='image' className='w-full h-60 object-cover' />

            <div className='p-6'>
                <h3 className='text-xl font-semibold mb-2'>{title}</h3>
                <p className='text-gray-400 mb-4'>{description}</p>
                <div className='flex flex-wrap gap-2 mb-4'>
                    {tech.map((item, index) => (
                        <span key={index} className='bg-dark-400 rounded-full px-3 text-sm py-1'>{item}</span>

                    ))}
                </div>
                <div className='flex gap-2'>
                    <a href='#' className='bg-blue-500 rounded-lg font-medium transition duration-400 px-4 py-2 hover:bg-blue-700 text-center flex-1'>View more</a>
                    <a href='#' className='border border-blue-500 font-medium rounded-lg text-center px-4 py-2 transition duration-400 hover:bg-blue-500 flex-1'>Code</a>
                </div>
            </div>

        </div>
    )
}
