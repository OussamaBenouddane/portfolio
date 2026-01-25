import '@/components/styles/projects.css'

import React from 'react'
import { Divider } from './Divider'
import { ProjectCard } from './ProjectCard'
import { projects } from '@/app/portfolio'

export const Projects = () => {
  const project = Object.entries(projects)[0];
  console.log(project);
  return (
    <div>
      {/* <Divider text={`${project[0].toUpperCase()} Projects`} />
      <div className='projects-container'>
        <ProjectCard data={project[1][0]} />
      </div> */}
      {
        Object.entries(projects).map(([key, value]) => (
          <div key={key} className='projects-part'>
            <Divider text={`${key.toUpperCase()} Projects`} />
            <div className='projects-container'>
              {value.map((project, index) => (
                <ProjectCard key={index} data={project} />
              ))}
            </div>
          </div>
        ))
      }
    </div>
  )
}
