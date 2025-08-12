import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useRef } from 'react';

function App() {

  const [count,setCount] = useState(0);

  let val = 1;
  let val2 = useRef(0);

  const handleClick = (() => {
    val = val + 1;
    console.log("value if val : ", val);

    val2.current = val2.current + 1;
    console.log("value of val2 : ",val2.current);

    setCount(count + 1);
  });

  useEffect(() => {
    console.log("RENDERED AGAIN");
  })
  //runs on every render
  //whenever state variable is updated the page is rendered again


  let buttonRef = useRef();

  function changeColor(){
    buttonRef.current.style.backgroundColor = "red";
  }
  

  return (
    <div>
      <button onClick={handleClick}  ref={buttonRef} >
      Increment
    </button>
    <br />
    <br />
    <div>
      COUNT : {count}
    </div>
    <br />
    <br />
    <br />
    <button onClick={changeColor} >
      CHANGE COLOR OF 1st BUTTON
    </button>
    </div>
  )
}

export default App
