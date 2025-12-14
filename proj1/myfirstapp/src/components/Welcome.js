//rce
import React, { Component } from 'react'

class Welcome extends Component {
  render(props) {
    return (
      <div>
        hi your name is: {this.props.name} , and your designation is:{this.props.desig}
      </div>
    )
  }
}

export default Welcome