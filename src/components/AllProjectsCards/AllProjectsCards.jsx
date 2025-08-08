import React from 'react'
import './AllProjectsCards.css'
import ProjectCard from '../ProjectCard/ProjectCard'
import dataProjects from './../../data/dataProjects'

/* mapping component : */
const AllProjectsCards = () => {

    const allProjects = dataProjects.map(project =>
        <ProjectCard
            key={project.id}
            ImgProject={project.ImgProject}
            title={project.title}
            text={project.text}
            view={project.view}
        />
    )
    console.log(allProjects);

    return (
        <div className='all-projects-cards'>
            <h2 className='title_section'>Projects</h2>
            <div className='projects-container'>
                {allProjects}
            </div>
        </div>
    )
}

export default AllProjectsCards