import React from 'react'
import ADI_pic from '../assets/IMG_3749.jpg'
import "./UserCards.css"

const UserCards = (props) => {
  return (
    <div className='user_container' style={props.style}>
      <p id='user_name'>{props.name}</p>
      <img id='user_image' src={props.image} alt={props.name} />
      <p id='user_desc'>{props.decs}</p>
    </div>
  )
}

export default UserCards
