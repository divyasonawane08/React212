//rafce
import React, { useEffect, useState } from 'react'

const Resize = () => {
    const [wsize,setsize]=useState(window.innerWidth);
    useEffect(()=>{
        const handlersize=()=>{
            setsize(window.innerWidth);
        }
        window.addEventListener('resize',handlersize);
    })
  return (
    <div>
        <h1>Window Width:{wsize}</h1>
    </div>
  )
}

export default Resize