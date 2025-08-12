import React from 'react'
import { useState,useEffect } from 'react'

const ResizeComponent = () => {

    const [windowWidth,setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
      const handleResize = () => {setWindowWidth(window.innerWidth)};
    //   OR
    //   function handleResize(){
    //     setWindowWidth(window.innerWidth);
    //   }

      window.addEventListener('resize' , handleResize);
      console.log("EVENT LISTNER ADDED");
    
      return () => {
        window.removeEventListener('resize' , handleResize);
        console.log("EVENT LISTNER REMOVED");

      }
    }, [])
    //runs on 1st render
    

  return (
    <div>
      <h1>WINDOW WIDTH: {windowWidth}px</h1>
    </div>
  )
}

export default ResizeComponent
