import './App.css';
import Home from './components/Home';
import About from './components/About';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import NoMatch from './components/NoMatch';
import Product from './components/Product';
import Laptop from './components/Laptop';
import Mobile from './components/Mobile';
import Users from './components/Users';
import UserDetails from './components/UserDetails';
import MycForm from './components/MycForm';
import MyucForm from './components/MyucForm';
import FormValidation from './components/FormValidation';
import Multiple from './components/Multiple';

function App() {
  return (
  /*  <>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />

       
        <Route path='/product' element={<Product />}>
          <Route path='mobile' element={<Mobile />} />
          <Route path='laptop' element={<Laptop />} />
        </Route>
        <Route path='Users' element={<Users/>}></Route>

        <Route path='Users/:userid' element={<UserDetails/>}></Route>

        <Route path='*' element={<NoMatch />} />
      </Routes>
    </>   */

    // <MycForm/> 
    // <MyucForm/> 
    // <FormValidation/>
    <Multiple/>

  );
}

export default App;
