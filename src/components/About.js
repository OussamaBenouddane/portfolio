import React from 'react'
import { Divider } from './Divider'
import { about } from '@/app/portfolio'
import '@/components/styles/about.css'

export const About = () => {
  return (
    <div className='about'>
      <Divider text='About' />
      <div className='about-bio'>
        {about.bio}
      </div>
    </div>
  )
}
