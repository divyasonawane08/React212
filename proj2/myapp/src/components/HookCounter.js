//rafce
import React, { useEffect, useState } from 'react'

const HookCounter = () => {
    const [count,setCount]=useState(0);
    useEffect(()=>{
        document.title=`you clicked ${count} times`;
    })
  return (
    <>
    <h1>Counter App</h1>
    <h1>count:{count}</h1>
    <button onClick={()=>setCount(count+1)}>Increment</button>
    </>
  )
}

export default HookCounter