import React from 'react'
import { Hero } from '../Components/Hero'
import { About } from '../Components/About'
import { Skills } from '../Components/Skills'
import { Work } from '../Components/Work'
import { Contact } from '../Components/Contact'


export const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Work />
      <Contact />
     
     
    </div>
  )
}
