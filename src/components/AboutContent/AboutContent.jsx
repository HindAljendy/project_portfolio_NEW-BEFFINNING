import React from 'react'
import './AboutContent.css'
import { Link } from 'react-router-dom'
import ImgAbout1 from './../../assets/react1.jpg'
import ImgAbout2 from './../../assets/react2.webp'

const AboutContent = () => {
    return (
        <div className='about-content'>
            <div className="container-aboutContent">
                <div className="left">
                    <h2>Who Am I ?</h2>
                    <p>I'm a react frontend developer .
                        I create responsice secure websites for my clients.
                    </p>
                    <Link to="/contact" className="btn">contact</Link>
                </div>
                <div className="right">
                    <div className="images">
                        <div className="img-top">
                            <img src={ImgAbout1} alt="ImgAbout1" />
                        </div>
                        <div className="img-bottom">
                            <img src={ImgAbout2} alt="ImgAbout2" />
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default AboutContent