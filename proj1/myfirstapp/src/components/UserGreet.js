//rce
import React, { Component } from 'react'

class UserGreet extends Component {
    //rconst
    constructor(props) {
      super(props)
    
      this.state = {isLoggedin:true}
    }
  render(){
/*1.if else
if(this.state.isLoggedin){
             return <h1>Welcome ABC</h1>
                }
                else
                {
               return <h1>Welcome Guest</h1>
                    }  */ 
    //2. Element Variable
    /*let res;
    if(this.state.isLoggedin){
            res=<h1>Welcome ABC</h1>
                }
                else
                {
            res=<h1>Welcome Guest</h1>
                    }  
                    return<div>{res}</div> 
                    */
        //3.Ternary Conditional Operator
        // return this.state.isLoggedin? <h1>Welcome Abc</h1>:<h1>Welcome Guest</h1>   
        
        //4.short circuit
        return this.state.isLoggedin && <h1>Welcome ABC</h1>
}
}

export default UserGreet