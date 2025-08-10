import React from "react";
import { main_race } from "./race.module.css";
import { news_container } from "./race.module.css";
import { race_video } from "./race.module.css";
import race from "../../assets/Race.mp4";
import { race_desc } from "./race.module.css";
import {btn} from "./race.module.css"
import {top_box} from "./race.module.css"
import {top_box1} from "./race.module.css"
import {top_box2} from "./race.module.css"

const RaceContainer = () => {
  return (
    <div className={main_race}>
      <div className={news_container}>
        <h1>our latest news</h1>
      </div>
      <div className={race_video}>
        <video src={race} playsInline autoPlay loop muted />
        <div className={race_desc}>
          <div className={top_box}>
            <div className={top_box1}>
              <span>a record breaking-force of nature</span>
            </div>
            <div className={top_box2}>
              <span>Setting a new bench-mark at 453.91 km/h. A triumph of passion, precision,</span>
              <span>And performance.</span>
            </div>
            <button className={btn}>
            <span>watch</span>
            <span>the</span>
            <span>record</span>
          </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default RaceContainer;
