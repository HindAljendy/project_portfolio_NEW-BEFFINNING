import React from 'react'
import ImgHero from './../../assets/intro-bg.jpg'
import './Hero.css'
import { Link } from 'react-router-dom'

const Hero = () => {
    return (
        <div className='hero'>
            <div className="mask">
                <img src={ImgHero} alt="ImgHero" />
            </div>
            <div className="content">
                <p>HI, I'M A FREELANCER.</p>
                <h1>REACT DEVELOPER.</h1>
                <div className='buttons'>
                    <Link className="btn" to="/projects">projects</Link>
                    <Link  className="btn btn-light" to="/contact">contact</Link>
                </div>
            </div>

        </div>
    )
}

export default Hero