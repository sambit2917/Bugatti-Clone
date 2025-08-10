import React from 'react'
import {home_video} from "./home.module.css"
import home from "../../assets/Home.mp4"
import {video_box} from "./home.module.css"
import {btn} from "./home.module.css"
import {top_box} from "./home.module.css"
import {top_box1} from "./home.module.css"
import {top_box2} from "./home.module.css"

const HomeVideo = () => {
  return (
    <div className={home_video}>
      <video src={home} playsInline autoPlay loop muted/>
      <div className={video_box}>
        <div className={top_box}>
            <div className={top_box1}>
              <h1>this is for </h1>
            </div>
            <div className={top_box2}>
              <h1>eternity </h1>
            </div>
        </div>
        <button className={btn}><span>discover</span> 
          <span>the</span> 
          <span>bugatti</span>
          <span>tourbillon</span>
        </button>
      </div>
    </div>
  )
}

export default HomeVideo
