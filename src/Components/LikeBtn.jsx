import React from 'react'
import { useState } from 'react'

function LikeBtn() {
    let [islike, setIsLike] = useState(false);
    let [count, setcount] = useState(0);

    function click(){
        setIsLike(!islike);
        setcount(count+1);
    }

    let style1 = {color: "red"};


  return (
    <>
        <h4>count = {count}</h4>
        <p onClick={click}>
            { islike ? (<i class="fa-solid fa-heart" style={style1}></i>):(<i class="fa-regular fa-heart" ></i>)}
            
        </p>
    </>
  )
}

export default LikeBtn
