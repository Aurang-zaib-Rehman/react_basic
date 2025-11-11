import React from 'react'
import { useState } from 'react';

function Counter() {
    let [count,setcount] = useState(0);
    function inccount(){
        setcount(count+1)
    }
    function deccount()
    {
      setcount(count-1)
    }
  return (
    <>
        <h2>count = {count}</h2>
        <button onClick={inccount}>increment Count</button>
        <button onClick={deccount}>decrement count</button>
    </>
  )
}

export default Counter
