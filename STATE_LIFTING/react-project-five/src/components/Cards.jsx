import React from 'react'

const Cards = (props) => {
  return (
    <div>
      {/* {props.name} */}
      <input type="text" onChange={(evet) => props.setName(event.target.value)}/>        
      <p>NAME IN STATE VARIABLE IS: {props.name}</p>
    </div>
  )
}

export default Cards
