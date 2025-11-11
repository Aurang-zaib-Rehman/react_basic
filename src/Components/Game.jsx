import React from 'react'
import { useState } from 'react'
import './Card.css';



//           //////  Understanding the object as a state variable //////////


function Game() {
let [moves, setmoves] = useState({blue:0, red:0, yellow:0, green:0,});

function blue_Move(){
  setmoves((prevmoves) => ({
    ...prevmoves, 
    blue:prevmoves.blue + 1
  }));
}


function red_Moves(){
  setmoves((prevmoves) => ({
    ...prevmoves,
    red:prevmoves.red + 1
  }));
}



function yellow_Moves(){
  setmoves((prevmoves) =>({
    ...prevmoves,
    yellow:prevmoves.yellow + 1
  }));
}


function green_Moves(){
  setmoves((prevmoves)=>({
    ...prevmoves,
    green:prevmoves.green + 1
  }));
}
  return (
    <>
        <div className="main-card">
        <div className="board">
          <p>blueMove = {moves.blue}</p>
          <button onClick={blue_Move} className='blue'>+1</button>

          <p>redMove = {moves.red}</p>
          <button onClick={red_Moves} className='red'>+1</button>

          <p>yellowMove = {moves.yellow}</p>
          <button onClick={yellow_Moves} className='yellow'>+1</button>

          <p>greenMove = {moves.green}</p>
          <button onClick={green_Moves} className='green'>+1</button>
        </div>
        </div>
    </>
  )
}

export default Game





