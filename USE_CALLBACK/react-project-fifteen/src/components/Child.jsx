import React from 'react'

const Child = React.memo((props) => {

    console.log("Child component got rendered again");

  return (
    <div>
      <button onClick={props.handleClick}>
        {props.buttonName}
      </button>
    </div>
  )
})

//React.memo -> wrap -> child component will be refrained 
// from re-rendering ...child component
//will be re-render only when props are changed

//{props.buttonName} -- > is a value so we can use React.memo() but
//no in case of a function 



//when the page is re-rendered the functions are re-created and new functions are pointed on different reference
//so when we pass handlleClick as a prom in parent component the child component thinks it is a different function a gets re-render due to change in props

export default Child
