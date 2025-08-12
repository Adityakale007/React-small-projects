import React from 'react'
import { useState,useEffect } from 'react'

const TimerComponent = () => {

    const [second,setSecond] = useState(0);

    useEffect(() => {
      const intervalId = setInterval(() => {
        console.log("TIMER STARTED")
        setSecond(prevSecond => prevSecond+1)
      }, 1000);
      //runs on every 1 second
    
      return () => {
        console.log("TIMER STOPED")
        //will be executed when you will remove <TimerComponent /> from App.jsx
        clearInterval(intervalId);
      }
    }, [])
    //runs on first render


  return (
    <div>
      <h1>SECONDS: {second}</h1>
    </div>
  )
}

export default TimerComponent
