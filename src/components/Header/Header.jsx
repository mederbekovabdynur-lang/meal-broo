import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div>
      Header
      <Link to="/service">Service</Link>
      <Link to='/about'>About</Link>
      <Link to="/">Home</Link>
    </div>
  )
}

export default Header
