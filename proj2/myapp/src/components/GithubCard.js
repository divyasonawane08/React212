//rafce
import React from 'react'

const GithubCard = ({user}) => {
  return (
    <div className='github-card'>
        <img src={user.avatar_url} className='github-avatar' alt=""/>
        <h1>{user.login}</h1>
        <a href={user.html_url} target='_blank' >view Profile</a>
        <p><b>Followers:{user.followers}</b></p>
        <p><b>Following:{user.following}</b></p>
    </div>
  )
}

export default GithubCard