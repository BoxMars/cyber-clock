"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Clock = ({ hour = 1, min = 30, none=false, second=-1, dot=false }) => {
  const hourRotation = ((hour % 12) * 30)-90;
  const minuteRotation = (min * 6)-90;
  const secondRotation = (second * 6)-90;

  return (
    <div className="relative w-20 h-20 border-4 border-gray-700 rounded-full">
      {/* Hour Hand */}
      {!none && !dot && <motion.div
        className="absolute w-8 h-1 bg-white left-1/2 bottom-1/2 rounded"
        animate={{ 
          rotate: hourRotation,
          transformOrigin: "left center",
        }}
        transition={{ type: "spring", stiffness: 100 }}
      />}
      {/* Minute Hand */}
      {!none && !dot &&  <motion.div
        className="absolute w-8 h-1 bg-blue-400 left-1/2 bottom-1/2 rounded"
        animate={{ 
          rotate: minuteRotation,
          transformOrigin: "left center",
         }}
        transition={{ type: "spring", stiffness: 100 }}
      />}

      {!none && !dot && second>=0 && <motion.div
        className="absolute w-8 h-1 bg-red-400 left-1/2 bottom-1/2 rounded"
        animate={{ 
          rotate: secondRotation,
          transformOrigin: "left center",
         }}
        transition={{ type: "spring", stiffness: 100 }}
      />}

      {
        !none && dot && <div className="absolute w-2 h-2 bg-white left-1/2 bottom-1/2 rounded-full" />
      }


    </div>
  );
};

const ClockByTime = ({time}) => {
  if (time===null){
    return <Clock none/>
  }
  if (time.length===2){
    return <Clock hour={time[0]} min={time[1]}/>
  }
  if (time.length===3){
    return <Clock hour={time[0]} min={time[1]} second={time[2]}/>
  }
}

const ClockGroup = ({num=1}) =>{

  const dist={
    0:[
      [
        [3,30],
        [12,30],
        [12,15]
      ],
      [
        [9,30],
        [12,30],
        [12,45],
      ]
    ],
    1:[
      [
        null,
        null,
        null,
      ],
      [
        [6,30],
        [12,30],
        [12,0],
      ]
    ],
    2:[
      [
        [3,15],
        [3,30],
        [12,15],
      ],
      [
        [9,30],
        [12,45],
        [9,45],
      ]
    ],
    3:[
      [
        [3,15],
        [3,15],
        [3,15],
      ],
      [
        [9,30],
        [12,30,45],
        [12,45],
      ]
    ],
    4:[
      [
        [6,30],
        [12,15],
        null
      ],
      [
        [6,30],
        [12,30,45],
        [12,0],
      ]
    ],
    5:[
      [
        [3,30],
        [12,15],
        [3,15],
      ],
      [
        [9,45],
        [9,30],
        [12,45],
      ]
    ],
    6:[
      [
        [3,30],
        [12,30,15],
        [12,15],
      ],
      [
        [9,45],
        [9,30],
        [12,45]
      ]
    ],
    7:[
      [
        [9,15],
        null,
        null,
      ],
      [
        [9,30],
        [12,30],
        [12,0]
      ]
    ],
    8:[
      [
        [3,30],
        [12,30,15],
        [12,15],
      ],
      [
        [9,30],
        [12,30,45],
        [12,45],
      ]
    ],
    9:[
      [
        [3,30],
        [12,15],
        [3,15]
      ],
      [
        [9,30],
        [12,30,45],
        [12,45],
      ]
    ]
  }
  
  const matrix=dist[num];
  
  console.log(matrix)
  return(
    <div className="flex flex-row items-start justify-start">
      {
        Array.from({ length: 2 }, (_, i) => (
          <div className="flex flex-col items-start justify-start" key={i}>
            {
              matrix[i].map((time, j) => (
                <ClockByTime time={time} key={j}/>
              ))
            }
          </div>
        ))
      }
      
    </div>
  )
}

export default function CyberClockClock24() {
  const [time, setTime] = useState(new Date());

  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const [second, setSecond] = useState("");

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    if (time.getHours() <=9){
      setHour("0"+time.getHours());
    }
    else{
      setHour(time.getHours().toString());
    }
    if (time.getMinutes() <=9){
      setMinute("0"+time.getMinutes());
    }
    else{
      setMinute(time.getMinutes().toString());
    }
    if (time.getSeconds() <=9){
      setSecond("0"+time.getSeconds());
    }
    else{
      setSecond(time.getSeconds().toString());
    }
  }, [time]);
  // useEffect(() => {
  //   console.log(hour, minute, second);
  // }, [hour, minute, second]);

  return (
    <div className="bg-black">
      <div className="flex flex-row items-start justify-start">
        {
          Array.from({ length: 16 }, (_, i) => (
            
              <Clock hour={9} min={15} key={i}/>
          ))
        }
      </div>

      <div className="flex flex-row items-start justify-start">
        <div>
        {
          Array.from({ length: 3 }, (_, i) => (
              <Clock none key={i}/>
          ))
        }
        </div>

        <ClockGroup num={hour[0]}/>

        <ClockGroup num={hour[1]}/>
        <div>
          <Clock none/>
          <Clock dot/>
          <Clock dot/>
        </div>
        <ClockGroup num={minute[0]}/>

        <ClockGroup num={minute[1]}/>
        <div>
          <Clock none/>
          <Clock dot/>
          <Clock dot/>
        </div>
        <ClockGroup num={second[0]}/>

        <ClockGroup num={second[1]}/>
        <div className="flex flex-col items-start justify-start">
        {
          Array.from({ length: 3 }, (_, i) => (
              <Clock none key={i}/>
          ))
        }
        </div>
      </div>

      <div className="flex flex-row items-start">
        {
          Array.from({ length: 16 }, (_, i) => (
              <Clock hour={9} min={15} key={i}/>
          ))
        }
      </div>
    </div>
  );
}
