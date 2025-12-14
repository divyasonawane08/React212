//rafce
import React, { useState } from 'react'

const Multiple = () => {
    //a single state obj that holds all the form data
    const [formData,setFormdata]=useState({n:'',email:''});
    const handeSubmit=(e)=>{
        e.preventDefault();
        console.log(formData);
    }
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormdata({...formData,[name]:value});
    }
  return (
   <div className='abc'>
    <h1>Multiple inputs</h1>
    <form onSubmit={handeSubmit}> 
        <label>Name:</label>
        <input type='text' name='n' value={formData.n} onChange={handleChange}/>
        <br/>
        <label>Email:</label>
        <input type='email' name='email' value={formData.email} onChange={handleChange}/>
        <br/>
        <button type='submit'>Submit</button>
    </form>
    </div>
  )
}

export default Multiple