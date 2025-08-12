import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'
import LoggerComponent from './components/LoggerComponent'
import TimerComponent from './components/TimerComponent'
import DataFetcher from './components/DataFetcher'
import ResizeComponent from './components/ResizeComponent'
import MultiEffectComponent from './components/MultiEffectComponent'

function App() {

  // const [count,setCount] = useState(0);
  // const [total,setTotal] = useState(1);

  // function handleClick(){
  //   setCount(count+1);    
  // }

  // function handleClickTotal(){
  //   setTotal(total+1);    
  // }

  //first -> side-effect function
  //second -> clean-up function
  //third -> comma separeted dependandcy list --> updation os this will run side-effect logic

  // useEffect(() => {
  //   first

  //   return() => {
  //     second
  //   }
  // },[third])

  //VARIATION-1
  //runs on every render

  // useEffect(() => {
  //   alert("YOUR PAGE HAS BEEN RENDERED")
  // })
  

  // VARIATION-2
  //runs only on first render

  // useEffect(() => {
  //   alert("I WILL RUN ONLY ON FIRST RENDER");
  // }, [])


  // VARIATION-3
  //on updating count

  // useEffect(() => {
  //   alert("I WILL RUN ON EVERY UPDATE OF COUNT");
  // }, [count])
  


  // VARIATION-4
  //multiple dependencies
  
  // useEffect(() => {
  //   alert("I WILL RUN ON EVERY UPDATE OF COUNT/TOTAL")
  // }, [count , total])


  // VARIATION-5
  //now use clean up function

  // useEffect(() => {
  //   alert("COUNT IS UPDATED")
  
  //   return () => {
  //     alert("COUNT IS UNMOUNTED FROM UI --> purana vala count hat gaya hai")
  //   }
  // }, [count])
  
  



  return (
    <div>
      {/* <button onClick={handleClick}>
        UPDATE COUNT
      </button>
      <br />
      CLICK COUNT: {count}    render on every count as count is a state variable

      <br />

      <button onClick={handleClickTotal}>
        UPDATE TOTAL
      </button>
      <br />
      CLICK TOTAL: {total} */}



      {/* <LoggerComponent /> */}


      {/* <TimerComponent /> */}


      {/* <DataFetcher /> */}

      {/* <ResizeComponent /> */}

      {/* <MultiEffectComponent /> */}
    </div>
  )
}

export default App
