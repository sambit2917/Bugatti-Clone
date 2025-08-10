import React from 'react'
import race_video from "../../assets/Race Videos/2025-model-teaser-videos-bolide_720.mp4"
import race_video1 from "../../assets/Race Videos/2025-model-teaser-videos-tourbillon_720.mp4"
import race_video2 from "../../assets/Race Videos/2025-model-teaser-videos-w16mistral_720.mp4"

const RaceCard = () => {
    const car_data = [
        {
            video:race_video
        },
        {
            video:race_video1
        },
        {
            video:race_video2
        }
    ]
  return (
    <div>
      {
        car_data.map((ele,i)=>{
            return(
                <div key={i}>
                    <video src={ele.video}/>
                </div>
            )
        })
      }
    </div>
  )
}

export default RaceCard
