import { about } from '@/app/portfolio'
import React from 'react'
import '@/components/styles/header.css'
import Image from 'next/image'
import { Socials } from './Socials'

export const Header = () => {
  return (
    <div className='header'>
      <div>{about.name}</div>
      <Socials />
    </div>
  )
}
