import React from 'react'
import { Divider } from './Divider'
import { about } from '@/app/portfolio'
import '@/components/styles/footer.css'

export const Footer = () => {
  return (
    <div className='footer'>
      <Divider text='Get in touch' />
      <ul className='f-socials'>
        {
          Object.entries(about.contacts).map(([key, value]) => (
            <li key={key}>
              <a href={value.link} className='f-link'>{value.link}</a>
            </li>
          ))
        }
      </ul>
    </div>
  )
}
