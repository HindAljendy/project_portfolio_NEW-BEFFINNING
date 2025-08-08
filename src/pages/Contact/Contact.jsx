import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import HeroPage from '../../components/HeroPage/HeroPage'
import Footer from '../../components/Footer/Footer'
import { Form } from 'react-router-dom'
import FormContact from '../../components/FormContact/FormContact'

const Contact = () => {
  return (
    <div>
      <Navbar/>
      <HeroPage title="CONTACT." text="Let's have a chat"/>
      <FormContact/>
      <Footer/>
    </div>
  )
}

export default Contact