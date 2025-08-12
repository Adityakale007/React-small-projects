import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset, incrementByAmount } from './Features/Counter/CounterSlice'
import SplashCursor from './components/cursor'
import TrueFocus from './components/tureFocus'

function App() {

  const [amount,setAmount] = useState(0);
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  function handleIncrementClick(){
    dispatch(increment());
  }
  function handleDecrementClick(){
    dispatch(decrement());
  }
  function handleResetClick(){
    dispatch(reset());
  }
  function handleIncbyAmountClick(){
    dispatch(incrementByAmount(amount));
  }

  return (
    <div className='container'>
      <button onClick={handleIncrementClick}>
        +
      </button>
      <br />
      <br />
      <p>COUNT : {count} </p>
      <br />
      <button onClick={handleDecrementClick}>
        -
      </button>
      <br /><br />
      <button onClick={handleResetClick}>
        RESET
      </button>
      <br /><br />
      <input type="number"
              value={amount}
              placeholder='ENTER AMOUNT'
              onChange={(e) => setAmount(e.target.value)}
      />
      <br /><br />
      <button onClick={handleIncbyAmountClick}>
        INC BY AMOUNT
      </button>
      <br /><br />
      {/* <SplashCursor /> */}
      <TrueFocus 
        // sentence="True Focus"
        // manualMode={false}
        // blurAmount={5}
        // borderColor="red"
        // animationDuration={2}
        // pauseBetweenAnimations={1}
      />

    </div>
  )
}

export default App
