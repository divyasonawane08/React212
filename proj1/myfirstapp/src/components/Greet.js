//rafce
import React from 'react'

const Greet = (props) => {
  return (
    <div>
        <h1>Hello, {props.name} designation: {props.desig}!!!</h1>
        {props.children}


    </div>
  )
}

export default Greet