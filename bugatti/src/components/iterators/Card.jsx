import React from 'react'
import car1 from "../../assets/Images/maison3.avif"
import car2 from "../../assets/Images/maison2.avif"
import car3 from "../../assets/Images/maison.avif"
import {all_cards,card_img,img_head,btn} from "./card.module.css"

const Card = () => {
    const car_data=[
        {
            img:car1,
            sub:'discover bugatti',
            heading:'if comparable, it is no longer bugatti',
            btn:'learn more about bugatti'
        },
        {
            img:car2,
            sub:'historic models',
            heading:'milestone in the automotive history',
            btn:'learn more about our historic models'
        },
        {
            img:car3,
            sub:'careers',
            heading:'working',
            btn:'learn more about carrers at bugatti'
        }
    ]
  return (
    <div className={all_cards}>
      {
        car_data.map((ele,i)=>{
            return(
                <div className={card_img} key={i}>
                    <img src={ele.img}/>
                    <span>{ele.sub}</span>
                    <div className={img_head}>
                        <h2>{ele.heading}</h2>
                    </div>
                    <button className={btn}>{ele.btn}</button>
                </div>
            )
        })
      }
    </div>
  )
}

export default Card
