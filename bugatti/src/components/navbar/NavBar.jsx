import React from 'react'
import {nav} from "./nav.module.css"
import {nav_left} from "./nav.module.css"
import {nav_mid} from "./nav.module.css"
import {nav_right} from "./nav.module.css"

const NavBar = () => {
  return (
    <nav id={nav}>
      <div className={nav_left}>
        <ul>
            <li>la marque</li>
            <li>hyper sports car</li>
            <li>life style</li>
        </ul>
      </div>
      <div className={nav_mid}>
        <h2>bugatti</h2>
      </div>
      <div className={nav_right}>
        <ul>
            <li>newsroom</li>
            <li>store</li>
            <li>en</li>
            <li>fr</li>
        </ul>
      </div>
    </nav>
  )
}

export default NavBar
