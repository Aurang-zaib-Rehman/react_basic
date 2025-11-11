import React from 'react'
import Card from './Components/Card'  
import Form from './Components/Form'
import Counter from './Components/Counter'
import LikeBtn from './Components/LikeBtn'
import Game from './Components/Game'
import Todo from './Components/Todo'
import Lottery from './Components/Lottery'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'


function App() {
  return (
    
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/'  element={<Lottery/>} />
        <Route path='/counter'  element={<Counter/>} />
        <Route path='/game'  element={<Game/>} />
        <Route path='/todo'  element={<Todo/>} />

      </Routes>



      {/* <Card features={["good", "bad", "school"]} />
      <Form/> */}
      {/* <Counter/> */}
      {/* <LikeBtn/> */}
      {/* <Game/> */}
      {/* <Todo/> */}
      {/* <Lottery/> */}
    </BrowserRouter>

























      
    
  )
}

export default App
