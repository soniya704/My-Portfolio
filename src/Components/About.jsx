import React from 'react'
import { motion } from 'framer-motion'
import { aboutInfo, item } from '../assets/items'


export const About = () => {
    function put(toy, toyBox = []) {
    toyBox.push(toy);
    return toyBox;
}

console.log(put('Toy Car'));
// -> ['Toy Car']
console.log(put('Teddy Bear'));

   
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity:1, y:0 }}
            transition={{ duration:0.6, ease:'easeOut' }}
            viewport={{ once: true }}
            id='about' className='py-20 bg-dark-200  '
        >
            <div className='container mx-auto px-6 '>
                {/* heading */}
                <h2 className='text-4xl font-bold text-center mb-4 '>About
                    <span className='text-blue-500'> Me </span>
                </h2>
                <p className='text-gray-400 max-w-2xl text-center mx-auto mb-16'>Get to know more about my background and passion</p>
                {/* image + my journey */}
                <div className='flex flex-col md:flex-row gap-12'>
                    <div className='md:w-1/2 rounded-2xl overflow-hidden'>
                    <motion.img
                    initial={{opacity: 0, y: 50}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 0.8, ease: 'easeOut'}}
                    viewport={{once: false, amount: 0.2}}     
                    src={item.profileimg} alt='provide' className='w-full h-full object-cover'/>
                    </div>

                    {/* text content */}
                    <motion.div
                    initial={{opacity: 0, y: 50}}
                    whileInView={{opacity: 1, y: 0}}
                    transition={{duration: 0.8, ease: 'easeOut'}}
                    viewport={{once: false, amount: 0.2}}
                    className='md:w-1/2'
                    >
                        <div className='rounded-2xl p-8'>
                            <h3 className='text-2xl font-semibold mb-6'>
                                My Journey
                            </h3>
                            <p className='text-gray-300 mb-6'>I’m a passionate front-end developer with a strong foundation in HTML, CSS, and JavaScript, along with hands-on experience building dynamic and responsive web applications using React and Tailwind CSS. I enjoy turning ideas into clean, user-friendly interfaces and continuously improving my skills by working on real-world projects.</p>
                            <p className='text-gray-300 mb-12'>Alongside web development, I also have working knowledge of Microsoft Excel and Power Query for data analysis and transformation.I am continuously learning, improving my skills, and currently building projects—like this portfolio website—to showcase my growth and technical abilities.</p>

                            {/* cards */}

                            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                                {aboutInfo.map((data, index) => (
                                    <div className='bg-dark-300 rounded-2xl p-6 transition-transform duration-400 hover:translate-y-2 cursor-pointer'>
                                        <div className='text-blue-500 text-4xl
                                        mb-4'>
                                            {data.icon}
                                        </div>
                                        <h3 className='text-xl font-semibold mb-4'>{data.title}</h3>
                                        <p className='text-gray-400'>{data.description}</p>

                                    </div>

                                ))}

                            </div>

                        </div>
                        

                    </motion.div>


                </div>
            </div>

        </motion.div>
    )
}
