import React, { useRef } from 'react'

function MyucForm() {
    const nameref=useRef();
    const emailref=useRef();
    const handeSubmit=(e)=>{
        e.preventDefault();
        console.log("Name is: ",nameref.current.value);
        console.log("Email is:",emailref.current.value);
        
    }
  return (
    <div className='abc'>
    <h1>My Uncontrolled Form</h1>
    <form onSubmit={handeSubmit}> 
        <label>Name:</label>
        <input type='text' ref={nameref}/>
        <br/>
        <label>Email:</label>
        <input type='email' ref={emailref}/>
        <br/>
        <button type='submit'>Submit</button>
    </form>
    </div>
  )
}

export default MyucForm