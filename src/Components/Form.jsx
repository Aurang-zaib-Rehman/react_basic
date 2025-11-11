import React from 'react'


function submt(event){
    event.preventDefault();
    console.log("the form was submitted successfully..........");
}

function Form() {
  return (
    <>
        <form>
            <input type="text" placeholder='Enter something.............' />
            <button onClick={submt}>Submit</button>
        </form>
    </>
  )
}

export default Form
