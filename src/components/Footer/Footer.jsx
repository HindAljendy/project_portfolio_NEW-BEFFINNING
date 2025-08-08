import React from 'react'
import './Footer.css'
import { FaFacebook, FaHome, FaLinkedin, FaMailBulk, FaPhone, FaTwitter } from 'react-icons/fa'

const Footer = () => {
    return (
        <div className='footer'>
            <div className="container-footer">
                <div className="left-section">
                    <div className="location">
                        <FaHome size={20} style={{ color: "#fff", marginRight: "4rem" }} />
                        <div>
                            <p>123 Housing Society.</p>
                            <p>Bangladesh.</p>
                        </div>
                    </div>
                    <div className="phone">
                        <h4><FaPhone size={20} style={{ color: "#fff", marginRight: "4rem" }}  />
                        1-2323-343-78
                        </h4>
                    </div>
                    <div className="email">
                        <h4><FaMailBulk size={20} style={{ color: "#fff", marginRight: "4rem" }}  />
                        info@gmail.com
                        </h4>
                    </div>
                </div>

                <div className="right-section">
                    <h4>About the Company</h4>
                    <p>This is me Hind Jendy , Frontend Developer. 
                        I enjoy discussing new projects and design challenges.
                    </p>
                    <div className="social">
                        <FaFacebook size={20} style={{ color: "#fff", marginRight: "1rem" }}/>           
                        <FaTwitter  size={20} style={{ color: "#fff", marginRight: "1rem" }}/>           
                        <FaLinkedin size={20} style={{ color: "#fff", marginRight: "1rem" }}/>           
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Footer