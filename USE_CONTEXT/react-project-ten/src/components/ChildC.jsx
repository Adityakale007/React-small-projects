import React from 'react'

import {themeContext } from '../App'
import { userContext } from '../App'
import { useContext } from 'react'

const ChildC = () => {

    const {theme,setTheme} = useContext(themeContext);
    const user = useContext(userContext);

    function handleClick(){
        if(theme === 'light')
            setTheme('dark');
        else
            setTheme('light')
    }

  return (
    <div>
      <button onClick={handleClick}>
        CHANGE THEME
      </button>

      data : {user}
    </div>
  )
}

export default ChildC
