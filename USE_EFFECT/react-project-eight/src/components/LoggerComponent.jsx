import React from 'react'
import { useState,useEffect } from 'react';

const LoggerComponent = () => {

    const [count,setCount] = useState(0);

    useEffect(() => {
      console.log('component rendered or count changed' , count)
    });
    //runs on every render

  return (
    <div>
      <h1>COUNT: {count}</h1>
      <button onClick={() => {setCount(count+1)}}>
        INCREMENT
      </button>
    </div>
  )
}

export default LoggerComponent
