import React from 'react'
import Navbar from './../../components/Navbar/Navbar'
import Footer from './../../components/Footer/Footer'
import HeroPage from '../../components/HeroPage/HeroPage'
import AllPricingCards from '../../components/AllPricingCards/AllPricingCards'
import AllProjectsCards from '../../components/AllProjectsCards/AllProjectsCards'

const Projects = () => {
  return (
    <div>
      <Navbar/>
      <HeroPage title="PROJECTS." text="some of my most recent works"/>
      <AllProjectsCards/>
      <AllPricingCards/>
      <Footer/>
    </div>
  )
}

export default Projects