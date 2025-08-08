import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Hero from '../../components/Hero/Hero'
import Footer from '../../components/Footer/Footer'
import AllProjectsCards from '../../components/AllProjectsCards/AllProjectsCards'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <AllProjectsCards/>
        <Footer/>
    </div>
  )
}

export default Home