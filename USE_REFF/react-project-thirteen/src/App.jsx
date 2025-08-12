import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useRef } from 'react';
import Galaxy from './components/galaxy';
import TargetCursor from './components/TargetCursor';


function App() {
const [time,setTime] = useState(0);

let timerRef = useRef();

function startTimer(){
  timerRef.current = setInterval(() => {setTime(time => time+1)}, 1000);
}
//we sstored the value in useref varible as after each interval the state variable time changes so 
//it will happen through re-render and hence its value will be persisted
function stopTimer(){
  clearInterval(timerRef.current);
}
function resetTimer(){
  stopTimer();
  setTime(0);  
}

  return (
    <div>
      {/* <Galaxy /> */}
      <TargetCursor 
        spinDuration={2}
        hideDefaultCursor={true}/>
      <h1>STOPWATCH : {time} seconds</h1>
      <br />
      <button onClick={startTimer} className="cursor-target">
        START
      </button>
      <br />
      <br />
      <button onClick={stopTimer} className="cursor-target">
        STOP
      </button>
      <br />
      <br />
      <button onClick={resetTimer} className="cursor-target">
        RESET
      </button>
    </div>
  )
}

export default App
