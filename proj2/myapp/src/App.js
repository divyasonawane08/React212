import logo from './logo.svg';
import './App.css';
import HookCounter from './components/HookCounter';
import Resize from './components/Resize';
import GithubCard from './components/GithubCard';
import SearchForm from './components/SearchForm';
import './components/GithubCard.css';
import { useState } from 'react';
import axios from 'axios';


function App() {

const [user,setUser]=useState('');
const [loading,setLoading]=useState(false);
const [error,setError]=useState('');

const fetchdata=async(username)=>{
  setLoading(true);
  setError('');
  try{
    const response=await axios.get(`https://api.github.com/users/${username}`);
      setUser(response.data);
  }
  catch(err){
    setError('User not found');
  }
  setLoading(false);
}
    

  return (
    <div className="App">
      {/* <HookCounter/> */}
      {/* <Resize/> */}
      
      <h1>Github Card App</h1>
      <SearchForm onSearch={fetchdata}/>
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        {user && <GithubCard user={user}/>}
    </div>
  );
}

export default App
