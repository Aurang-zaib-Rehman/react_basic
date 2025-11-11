import React from 'react'
import { useState } from 'react'


function Todo() {
    let [todos, setTodos] = useState(["zaib"]);
    let [newtodo, setnewtodo] = useState("");
    
  function addnewTask(){
    setTodos([...todos, newtodo])
    setnewtodo("")
  }
  function updateTodovalue(event){
    setnewtodo(event.target.value)
  }

    return (
    <div>
      <input type="text" placeholder="Enter todo" value={newtodo} onChange={updateTodovalue }/>
      <br /><br />
      <button onClick={addnewTask}>Add</button>
      <br /><br />
      <h4>Task Todo</h4>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;
