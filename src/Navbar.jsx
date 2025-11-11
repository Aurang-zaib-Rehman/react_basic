import React from 'react'
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <div>
      <Link to="/">
        Home
      </Link>
        
      <Link to="/counter">
        About
      </Link>

        <Link to="/todo">
        service
      </Link>


      <Link to="/game">
        Contact
      </Link>
    </div>
  )
}

export default Navbar
