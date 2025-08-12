import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserCards from './components/UserCards'

import Yesha_shah from './assets/IMG_3749.jpg'
import Ishika_Manna from './assets/IMG_4078.jpg'
import Akansha_arora from './assets/IMG_3842.jpg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container'>
      <UserCards name="Yesha Shah" decs="I JUST LOVE HER" image={Yesha_shah} style={{"border-radius":"50px"}}/>
      <UserCards name="Ishika Manna" decs="I JUST CANT FORGET HER" image={Ishika_Manna} style={{"border-radius":"50px"}}/>
      <UserCards name="Akanasha Arora" decs="I JUST WANT HER" image={Akansha_arora} style={{"border-radius":"50px"}}/>
    </div>
  )
}

export default App
