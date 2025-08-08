import React from 'react'
import './ProjectCard.css'
import { Link } from 'react-router-dom'

const ProjectCard = ({ImgProject ,title , text , view }) => {
    return (
        <div className='project-card'>
            <img src={ImgProject} alt="ImgProject1"/>
            <h2>{title}</h2>
            <p>{text}</p>
            <div className='buttons-project'>
                <Link to={view} className='btn'>view</Link>
                <Link to={view} className='btn'>source</Link>
            </div>
        </div>
    )
}

export default ProjectCard