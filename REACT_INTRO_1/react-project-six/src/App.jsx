import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import LogoutBtn from './components/LogoutBtn';
import LoginBtn from './components/LoginBtn';

function App() {
  
  //CONDITIONAL RENDERING

  const [isLoggedIn , setIsLoggedIn] = useState(true);

  // 1> If - Else 

  // if(isLoggedIn){
  //   return(
  //     <LogoutBtn />
  //   )
  // }
  // else{
  //   return(
  //     <LoginBtn />
  //   )
  // }

  //2> ternary 

  // return(
  //   <div>
  //     {isLoggedIn ? <LogoutBtn /> : <LoginBtn />}
  //   </div>
  // )

  //4> EARLY RETURN

  if(!isLoggedIn){
    return(
      <LoginBtn />
    )
  }

  //3>logical operator

  return(
    <div>
      <h1>WELCOME EVERYONE</h1>
      {isLoggedIn && <LogoutBtn />}
    </div>
  )
}

export default App
