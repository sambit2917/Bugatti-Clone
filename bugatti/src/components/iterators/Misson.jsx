import React from 'react'
import {misson,misson_head,second_head,card} from "./misson.module.css"
import Card from './Card'

const Misson = () => {
  return (
    <div className={misson}>
      <div className={misson_head}>
        <h1>la maison bugatti</h1>
        <div className={second_head}>
            <h2>Since 1909, the people at BUGATTI Automobiles create incomparable products and</h2>
            <h2>experiences by pushing the limits of aesthetics and dynamics.</h2>
        </div>
      </div>
      <div className={card}>
        <Card/>
      </div>
    </div>
  )
}

export default Misson
