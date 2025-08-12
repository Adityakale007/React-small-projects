import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cards from './components/Cards'
import Button from './components/button'

function App() {
  const [count, setCount] = useState(0)

  //making. a parent function ...so that it can pass to child function
function handelClick(){
  setCount(count+1);
}

  return (
    <>
      {/* <Cards /> */}

      {/* <Cards name="ADITYA KALE">
        <h1>Best WEB DEV course</h1>
        <p>Trying to be consistent in this</p>
        <p>Will complete the course soon</p>
      </ Cards>

      <Cards children="hello I am a children">
        hello jee THIS IS ADITYA KALE
      </Cards>

      <Cards children="hello I am a children"> */}
        {/* hello jee THIS IS ADITYA KALE */}
      {/* </Cards> */}


      <Button handelClick={handelClick} text="CLICK ME">
        <h1>YOU HAVE CLICKED {count} TIMES</h1>
      </Button>
    </>
  )
}

export default App
