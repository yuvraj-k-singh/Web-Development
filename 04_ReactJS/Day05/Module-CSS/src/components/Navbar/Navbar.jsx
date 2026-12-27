import React from 'react'
import styles from './Navbar.module.css'

const Navbar = () => {
  return (
    <div className={styles['navbar-section']}>
      <div className={styles.logo}>
        <h1>External CSS</h1>
      </div>
      <button className={styles.btn}>Login</button>
    </div>
  )
}

export default Navbar