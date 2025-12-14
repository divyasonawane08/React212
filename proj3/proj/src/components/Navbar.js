//rfce
import React from 'react'
import { Link,NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <>
    <nav className='ab'>
        <NavLink to='/' >Home</NavLink>
        <NavLink to='/about'>About</NavLink>
        <NavLink to='/product'>Product</NavLink>
    </nav>
    </>
)
}

export default Navbar