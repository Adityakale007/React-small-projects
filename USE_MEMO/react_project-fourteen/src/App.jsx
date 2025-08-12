import { useState,useMemo } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [count,setCount] = useState(0);
  const [input,setInput] = useState(0);

  function handleClick(){
    setCount(count+1);
  }


  function expensiveTask(num){
    console.log("INSIDE EXPENSIVE TASK");
    for(let i=0;i<1000000000;i++){};
    return num*2;
  }

  // let doubleValue = expensiveTask(input);
  // useMemo(() => first, [second])
  // first--> a function 
  // second--> onchange in second variable the first function is executed again -->dependency element
  let doubleValue = useMemo(() => expensiveTask(input), [input]);

  return (
    <div>
      <button onClick={handleClick}>
        Increment
      </button>
      <br />
      <div>
        COUNT : {count}
      </div>

      <div>
        <input type="number"
                placeholder='Enter Number Here'
                value = {input}
                onChange={(e)=>{setInput(e.target.value)}}
        />
      </div>

      <div>
        DOUBLE VALUE : {doubleValue};
      </div>
    </div>
  )
}

export default App
