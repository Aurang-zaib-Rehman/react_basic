import React from 'react'
import { useState } from 'react'
import { gentickets } from './helper';

function Lottery() {
    let [tickets, settickets] = useState(gentickets(3));
  return (
    <>
      <h7 className="">Lottery Game</h7>
      <div className="tickets">
        <span>{tickets[0]}</span>
        <span>{tickets[1]}</span>
        <span>{tickets[2]}</span>
      </div>
    </>
  )
}

export default Lottery
