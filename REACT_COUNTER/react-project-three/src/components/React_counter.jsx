import React, { useState } from 'react'
import "./React_counter.css"

const React_counter = () => {
  const [count , setCount] = useState(0);   //[state variable , state function]
  return (
    <div className='counter_container'>
      <p id='para'>YOU HAVE CLICKED {count} TIMES</p>
      <button id="btn" onClick={() => {setCount(count+1)}} >CLICK ME</button>
    </div>
  )
}

export default React_counter

