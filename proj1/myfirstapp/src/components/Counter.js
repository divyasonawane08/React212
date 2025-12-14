//rce
import React, { Component } from 'react'

class Counter extends Component {
//rconst
constructor(props) {
  super(props)

  this.state = {
    count:0
  }
}
incr(){
    this.setState({
          count:
        this.state.count+1
    })
    
}

  render() {
    return (
        <>
      <div>
        <h1>Counter App:{this.state.count}</h1>
        <button onClick={()=>this.incr()}>Increment</button>
        </div>
        </>
    )
  }
}

export default Counter