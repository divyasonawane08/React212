//rfce
import React, { useState } from 'react'


function FormValidation() {
     const [n,setName]=useState();
        const [email,setEmail]=useState();
        const handeSubmit=(e)=>{
            e.preventDefault();
            if(!n || !email){
                alert("Please fill alll the fields");
            }else{
            console.log('Name:',n);
            console.log('Email:',email);
            }
        }
  return (
     <div className='abc'>
    <h1>My Form validation</h1>
    <form onSubmit={handeSubmit}> 
        <label>Name:</label>
        <input type='text' value={n} onChange={(e)=>setName(e.target.value)}/>
        <br/>
        <label>Email:</label>
        <input type='email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <br/>
        <button type='submit'>Submit</button>
    </form>
    </div>
  )
}

export default FormValidation