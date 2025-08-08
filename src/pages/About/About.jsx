import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import HeroPage from '../../components/HeroPage/HeroPage'
import Footer from '../../components/Footer/Footer'
import AboutContent from '../../components/AboutContent/AboutContent'

const About = () => {
  return (
    <div>
      <Navbar />
      <HeroPage title="ABOUT." text="I'm a friendly frontend developer" />
      <AboutContent/>
      <Footer />
    </div>
  )
}

export default About