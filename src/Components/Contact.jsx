import React from 'react'
import { motion } from 'framer-motion';
import { GrLocation } from "react-icons/gr";
import { MdOutlineMailOutline } from "react-icons/md";
import { MdPhoneEnabled } from "react-icons/md";
import { Bs0Circle, BsGithub } from "react-icons/bs";
import { SiInstagram } from "react-icons/si";
import { BsTwitter } from "react-icons/bs";
import { IoLogoLinkedin } from "react-icons/io";
import { RiDribbbleFill } from "react-icons/ri";

export const Contact = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 1 }}
            whileInView={{ opacity: 1, y: 50 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            id='contact' className='py-20 bg-dark-200'
        >
            <div className='container mx-auto px-6'>
                <h2 className='text-4xl font-bold text-center mb-4'>Get In
                    <span className='text-blue-500'> Touch </span></h2>
                <p className='text-gray-400 mb-6 text-center'>Have a project in mind or want to collabrate? let's talk!</p>

                <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>

                    <div>
                        <form className='space-y-6'>
                            <div>
                                <label htmlFor='name' className='block text-gray-200 mb-2'>Your Name</label>
                                <input type='text' className='bg-dark-300 border border-dark-400 w-full px-4 outline-none py-3 rounded-lg' />

                            </div>
                            <div>
                                <label htmlFor='email' className='block text-gray-200 mb-2'>Email Address</label>
                                <input type='email' className='bg-dark-300 border border-dark-400 w-full px-4 outline-none py-3 rounded-lg' />

                            </div>
                            <div>
                                <label htmlFor='message' className='block text-gray-200 mb-2'>Your Message</label>
                                <textarea type='message' className='bg-dark-300 border border-dark-400 w-full h-40 px-4 outline-none py-3 rounded-lg' />

                            </div>
                            <button type='submit' className='w-full bg-blue-500 text-center px-6 py-3 rounded-lg text-xl font-medium transition duration-400 hover:bg-blue-700'>Send Message</button>
                        </form>
                    </div>

                    {/* contact information */}


                    <div className='space-y-8'>
                        <div className='flex items-start'>
                            <div className='text-blue-500 text-2xl mr-4'>
                                <GrLocation />
                            </div>
                            <div>
                                <h3>Location</h3>
                                <p>New Delhi, Naraina</p>
                            </div>
                        </div>

                        <div className='flex items-start'>
                            <div className='text-blue-500 text-2xl mr-4'>
                                <MdOutlineMailOutline />
                            </div>
                            <div>
                                <h3>Email</h3>
                                <p>sonikumari22011994@gmail.com</p>
                            </div>
                        </div>

                        <div className='flex items-start'>
                            <div className='text-blue-500 text-2xl mr-4'>
                                <MdPhoneEnabled />
                            </div>
                            <div>
                                <h3>Phone</h3>
                                <p>+91 8586096230</p>
                            </div>
                        </div>

                        <div className='pt-4'>
                            <h3 className='text-lg font-semibold mb-4'>Follow me</h3>
                            <div className='flex space-x-4'>
                                <a href='https://github.com/'target="_blank"  className='w-12 h-12 bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white rounded-full transition duration-400'>
                                    <BsGithub className='text-xl'/>

                                </a>

                                 <a href='#' className='w-12 h-12 bg-dark-300 flex items-center justify-center text-orange-400 hover:bg-orange-400 hover:text-white rounded-full transition duration-400'>
                                    <IoLogoLinkedin />
                                </a>

                                      <a href='#' className='w-12 h-12 bg-dark-300 flex items-center justify-center text-blue-400 hover:bg-blue-400 hover:text-white rounded-full transition duration-400'>
                                        <BsTwitter />

                                </a>

                                 <a href='#' className='w-12 h-12 bg-dark-300 flex items-center justify-center text-pink hover:bg-pink hover:text-white rounded-full transition duration-400'>
                                    <RiDribbbleFill />

                                </a>


                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </motion.div>
    )
}
