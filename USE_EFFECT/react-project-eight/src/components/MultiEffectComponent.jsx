import React from 'react'
import { useState,useEffect } from 'react'


const MultiEffectComponent = () => {

    const [count,setCount] = useState(0);
    const [second,setSecond] = useState(0);
  
    useEffect(() => {
          const intervalId = setInterval(() => {
            console.log("INTERVAL STARTED")
            setSecond(prevSecond => prevSecond+1)
          }, 1000);
          //runs on every 1 second
        
          return () => {
            //will be executed when you will remove <TimerComponent /> from App.jsx
            clearInterval(intervalId);
            console.log("INTERVAL STOPED")
          }
        }, [])
        //runs on first render


    useEffect(() => {
        console.log("Count Changed:" , count)
        }, [count])
        //side effect logic only runs when count is updated
    

  return (
    <div>
      <h1>COUNT: {count}</h1>
      <button onClick={() => {setCount(count+1)}}>
        CLICK ME
      </button>
      <h1>SECONDS: {second}</h1>
    </div>
  )
}

export default MultiEffectComponent
