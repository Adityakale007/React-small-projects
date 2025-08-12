import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChildA from './components/ChildA'
import { createContext } from 'react'


const themeContext = createContext();
const userContext = createContext();

function App() {

  const [theme,setTheme] = useState('Light');
  const [user,setUser] = useState("ADITYA");


  return (
    <div>
      <userContext.Provider value={user}>
        <themeContext.Provider value={{theme,setTheme}}>
        <div id='container' style={{backgroundColor : theme === 'light' ? "beige" : "black"}}>
          <ChildA />
        </div>
      </themeContext.Provider>
      </userContext.Provider>
    </div>
  )
}

export default App

export {themeContext}       ///////////////////////////////////////////////////////////////
export {userContext}       ///////////////////////////////////////////////////////////////
