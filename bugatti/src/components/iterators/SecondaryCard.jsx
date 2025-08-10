import React from 'react'
import {main_section,head,card} from './secondary.module.css'
import RaceCard from './RaceCard'

const SecondaryCard = () => {
  return (
    <div className={main_section}>
      <h1 className={head}>our hyper sports cars</h1>
      <div className={card}>
        <RaceCard/>
      </div>
    </div>
  )
}

export default SecondaryCard
