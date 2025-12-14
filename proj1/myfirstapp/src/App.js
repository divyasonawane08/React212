import logo from './logo.svg';
import './App.css';
import Greet from './components/Greet';
import Welcome from './components/Welcome';
import Message from './components/Message';
import Counter from './components/Counter';
import UserGreet from './components/UserGreet';


function App() {
  return (
    <div className="App">
      
      {/* <Greet name='Abc' desig='manager'>
        <p>This is content</p>
      </Greet>
      <Greet name='Xyz' desig='manager'>
        <button>Click here</button>
      </Greet> */}
      {/* <Welcome name='abc' desig='Engineer'></Welcome>
      <Welcome name='pqr' desig='manager'></Welcome> */}
      {/* <Message/> */}
      {/* <Counter/> */}
      <UserGreet/>

    </div>
  );
}

export default App;
