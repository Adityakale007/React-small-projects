import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Child from './components/Child';
import { useCallback } from 'react';
import ExpensiveComponent from './components/expensiveComponent';
import SplashCursor from './components/Cursor';


function App() {

  const [count,setCount] = useState(0);

  // const handleClick = () => {
  //   setCount(count+1);
  // }

  //in order to freeze the refernce of the function

  // useCallback(
  //   () => {
  //     first
  //   },
  //   [second],
  // )
  
  // const handleClick = 
  //   useCallback(
  //       () => {
  //         setCount(count+1)
  //       },
  //       []
  //     )//the function is freeze and it will only increment once
  const handleClick = useCallback(
    () => {
      setCount(count+1)
    },
    [count],
  )//here function is re-created on every change in count
  

  return (
    <div>
      {/* <button onClick={handleClick}>
        INCREMENT
      </button>
      <br />
      <div>
        COUNT : {count}
      </div>
      <br />
      <br />

      <div>
        <Child buttonName="CLICK ME" handleClick={handleClick} />
      </div> */}

      <ExpensiveComponent />
      <SplashCursor />
    </div>
  )
}

export default App
