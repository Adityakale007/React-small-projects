import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cards from './components/Cards'

function App() {

  //create state
  //manage state
  //chsnge state
  //and then sabhi child me sync kardunga sabhi state
  const [name,setName] = useState('');

  return (
      <div>
        <Cards title="card1" name={name} setName={setName}/>
        <Cards title="card2" name={name} setName={setName}/>  {/* the cards are used in sync due to state lifting and it is pased on to parent */}
        {/* <p>I am inside PARENT component and my name is: {name}</p>    here the name is being changed by card1 and the cange is reflected in parent section */}
      </div>
  )
}

export default App
