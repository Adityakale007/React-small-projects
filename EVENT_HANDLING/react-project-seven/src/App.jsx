import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  function handleClick(){
    alert("I GOT CLICKED!!!!")
  }

  function handleMouseOver(){
    alert("ARE YOU HOVERING")
  }

  function handleInputChange(e){
    console.log("VALUE TILL NOW: ", e.target.value);
  }
  
  function handleSubmit(e){
    e.preventDefault();   //now no refresh no reload
    //making my own behavior on submitting the form
    alert("FORM SUBMIT KRDU KYA?????????")
  }

  return (
    <>
      <div>
        {/* <p onMouseOver={handleMouseOver} style={{border: "1px solid black", color:"aqua"}}>
          I AM PARA
        </p>


        <button onClick={handleClick}>
          CLICK ME
        </button>
        
        <button onClick={() => {alert{"I GOT CLICKED"}}}>
          CLICK ME
        </button>*/}

        <form onSubmit={handleSubmit}>
          <input type="text" onChange={handleInputChange} />
          <button>SUBMIT</button>
        </form>
      </div>
    </>
  )
}

export default App
