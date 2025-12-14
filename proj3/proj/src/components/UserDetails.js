//rafce
import React from 'react'
import { useParams } from 'react-router-dom'

const UserDetails = () => {
    const param=useParams();
    const uid=param.userid;
  return (
    <div>
    <h1>Details of Users:{uid}</h1>

    </div>
  )
}

export default UserDetails