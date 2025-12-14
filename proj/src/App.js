import logo from './logo.svg';
import './App.css';
import Counter from './components/Counter';
import Hero from './components/Hero';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <div className="App">
      {/* <Counter/> */}
    <ErrorBoundary>
        <Hero heroName={'Superman'}/>
      <Hero heroName={'Batman'}/>
      <Hero heroName={'Joker'}/>
    </ErrorBoundary>
    </div>
  );
}

export default App;
