import React from 'react'
import './HeroPage.css'

/* Dynamic componnent : HeroPage the same in About , Contact , Project pages */
/* just different the heading .. */

const HeroPage = ({title , text}) => {
    return (
        <div className='hero-page'>
            <div className="heading">
                <h1>{title}</h1>
                <p>{text}</p>
            </div>
        </div>
    )
}

export default HeroPage