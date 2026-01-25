import React from 'react'
import { Divider } from './Divider'
import '@/components/styles/footer.css'
import { Socials } from './Socials'

export const Footer = () => {
  return (
    <div className='footer'>
      <Divider text='Get in touch' />
      <Socials />
    </div>
  )
}
