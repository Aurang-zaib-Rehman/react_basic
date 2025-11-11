import React from 'react'
import './Card.css'

function Card({ features }) {
  function One(){
    console.log("the button was clicked")
  }
  return (
    <>
      {features.map((item, index) => (
        <h1 key={index}>
          {index + 1}. {item}
        </h1>
      ))}
      <button onClick={One}>click me!</button>
    </>
  )
}

export default Card
