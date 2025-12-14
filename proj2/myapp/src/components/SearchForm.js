//rafce
import React, { useState } from 'react'

const SearchForm = ({onSearch}) => {
    var [query,setQuery]=useState('');
    const handleSubmit=(event)=>{
        event.preventDefault();
        if(query){
            onSearch(query);
            setQuery('');
        }
    }
  return (
    <form onSubmit={handleSubmit}>
        <input type='text' placeholder='Enter github username'
             value={query} onChange={(e)=>setQuery(e.target.value)}/>
        <button type='submit'>Search</button>
    </form>
  )
}

export default SearchForm