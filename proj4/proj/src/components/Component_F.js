//rafce
import React from 'react'
import { Trainer, Usercontext } from '../App'

const Component_F = () => {
  return (
    <div>
        <Usercontext.Consumer>
            {user=>{return(<h1>User is: {user}</h1>)}}
        </Usercontext.Consumer>
        <Trainer.Consumer>
            {user1=>{return(<h1>Trainer is: {user1}</h1>)}}

        </Trainer.Consumer>
    </div>
  )
}

export default Component_F