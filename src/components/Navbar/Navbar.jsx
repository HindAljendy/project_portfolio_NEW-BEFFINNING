import React, { useState } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useEffect } from 'react'

const Navbar = () => {

    /* change navbar background when i want to scroll the website : */
    const [sticky, setSticky] = useState(false)
    useEffect(() => {
        window.addEventListener('scroll', () => {
            window.scrollY > 50 ? setSticky(true) : setSticky(false)
        })
    }, [])

    const [click, setClick] = useState(false)
    const handelClick = () => setClick(!click)

    return (
        <div className={`navbar ${sticky ? 'dark-nav' : '' } `}>
            {/* logo */}
            <Link to="/">
                <h1 className='logo'>Portfolio.</h1>
            </Link>
            {/* menu */}
            <ul className={`nav-menu ${click ? 'show-menu-list' : 'hide-menu-list'}`}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/projects">Project</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>

            {/* menu-icon */}
            <div className="hamburger" onClick={handelClick}>
                {
                    click ? <FaTimes size={20} style={{ color: "#fff" }} /> :
                        <FaBars size={20} style={{ color: "#fff" }} />
                }
            </div>
        </div>
    )
}

export default Navbar