import React from 'react'
import '../styles/hero.css'

const Hero = () => {
  return (
    <div className='hero-section'>
      <h2>This is Hero Section</h2>
      <button className='btn'>Click Me!</button>
      <p>DrawBack: Btn CSS Property is automatic acquired from Navbar bydefault due to Global Style Nature of External CSS</p>
    </div>
  )
}

export default Hero
