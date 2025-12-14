//rfce
import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Product() {
  return (
    <>
    <nav>
    <Link to='mobile'>Mobile</Link>
    <Link to='laptop'>Laptop</Link>
    </nav>
    <Outlet/>
    </>
  )
}

export default Product