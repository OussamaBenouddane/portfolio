import { about } from '@/app/portfolio'
import React from 'react'
import '@/components/styles/header.css'

export const Header = () => {
  return (
    <div className='header'>
      <div>{about.name}</div>
      <ul className='h-socials'>
          {
            Object.entries(about.contacts).map(([key, value]) => (
              <li key={key}>
                <a href={value.link} className='h-link'>{value.link}</a>
              </li>
            ))
            }
      </ul>
    </div>
  )
}
