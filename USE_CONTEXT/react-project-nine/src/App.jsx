import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChildA from './components/ChildA'
import { createContext } from 'react'
import { useContext } from 'react'



//step:1 :: create Context
const UserContext = createContext();
//step:2 :: wrap all childs inside PROVIDER
//step:3 :: pass value


function App() {

  const [user,setUser] = useState({name: "ADITYA"});

  return (
    <div>
      <UserContext.Provider value={user}>
        <ChildA />
      </UserContext.Provider>
    </div>
  )
}

export default App


export {UserContext}
