import React from 'react'
import NavBar from '../navbar/NavBar'
import HomeVideo from '../iterators/HomeVideo'
import RaceContainer from '../iterators/RaceContainer'
import Misson from '../iterators/Misson'
import SecondaryCard from '../iterators/SecondaryCard'

const MainContainer = () => {
  return (
    <div>
      <NavBar/>
      <HomeVideo/>
      <RaceContainer/>
      <Misson/>
      <SecondaryCard/>
    </div>
  )
}

export default MainContainer
