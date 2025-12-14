import logo from './logo.svg';
import './App.css';
import Component_C from './components/Component_C';
import React from 'react';
import Counter from './components/Counter';

export const Usercontext=React.createContext();
export const Trainer=React.createContext();


function App() {
  return (
    <div className="App">
      <>
       {/* <Usercontext.Provider value={'Abc'}>
         <Trainer.Provider value={'PFSD'}>
           <Component_C/>

         </Trainer.Provider>
     </Usercontext.Provider> */}
         <Counter/>

     </>
     </div>
    
  );
}

export default App
