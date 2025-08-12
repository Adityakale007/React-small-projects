import React from 'react'
import { useRef } from 'react';
import { useCallback } from 'react';
import { useState,useMemo,useEffect } from 'react';


const ExpensiveComponent = () => {
    const [count,setCount] = useState(0);
    const [text,setText] = useState("");

    const previousFunction = useRef(null);

  const expensiveCalculation = useCallback(() => {
    console.log("RUNNING EXPENSIVE CLACULATION....");
    let result = 0;
    for(let i=0;i<10000000;i++){
        result += i;
    }
    return result;
  },[count]);
  //whenever count is updated the function will be re-created other wise it's reference is frezzed 

  useEffect(() => {
    if(previousFunction.current)//is valid
    {
        if(previousFunction.current === expensiveCalculation){
            console.log("function not re-created");
        }
        else{
            console.log("function got re-created");
        }
    }
    else{//null
        previousFunction.current = expensiveCalculation;
    }
  })
  


  return (
    <div>
      
        <input type="text"
                placeholder='TYPE HERE'
                value = {text}
                onChange={(e)=>{setText(e.target.value)}}
        />

        <p>EXPENSIVE CALCULATION RESULT : {expensiveCalculation()}</p>

        <button onClick={()=>{
            setCount(count+1);
        }}>
            INCREMENT
        </button>
      
    </div>
  )
}

export default ExpensiveComponent
