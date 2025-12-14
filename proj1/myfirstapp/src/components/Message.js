//rce
import React, { Component } from 'react'

 class Message extends Component {
    //rconst
    constructor(props) {
      super(props)
    
      this.state = {message:'Hello'}
      
    }

    changeMsg(){
        this.setState({message:'Welcome hi !!!!'})
    }
  render() {    
    return (
        <>
      <div>{this.state.message}</div>
      <button onClick={()=>this.changeMsg()}>click</button>
      </>
    )
  }
}

export default Message