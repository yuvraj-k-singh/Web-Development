import React from 'react'
import styles from './Hero.module.css'

const Hero = () => {
  return (
    <div className={styles['hero-section']}>
      <h2>This is Hero Section</h2>
      <button className={styles.btn}>Click Me!</button>
      <p>DrawBack: Btn CSS Property is automatic acquired from Navbar bydefault due to Global Style Nature of External CSS</p>
    </div>
  )
}

export default Hero