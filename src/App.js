import logo from './logo.svg';
import './App.css';
import FirstComponent from './components/FirstComponent';
import TaskComponent from './components/TaskComponent';
import PracticeComponent from './components/PracticeComponent';
import SecondComponent from './components/SecondComponent';
import ThirdComponent from './components/ThirdComponent';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import FourthComponent from './components/FourthComponent';
import FifthComponent from './components/FifthComponent';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <header className="App-header">
       <h1>Welcome to React</h1>
      </header>
      {/* the navigation links to the component pages */}
      <nav>
        <Link to={'/first'} className='navlinks'>FirstComponent</Link>
        <Link to={'/second'} className='navlinks'>SecondComponent</Link>
        <Link to={'/task'} className='navlinks'>TaskComponent</Link>
        <Link to={'practice'} className='navlinks'>PracticeComponent</Link>
        <Link to={'/third'}className='navlinks'>ThirdComponent</Link>
        <Link to={'/fourth'} className='navlinks'>FourthComponent</Link>
        <Link to={'/fifth'} className='navlinks'>FifthComponent</Link>
      </nav>
      <Routes>
      {/* importing the FirstComponent */}
      <Route path='/first' element={<FirstComponent />}/>
      {/* Importing the SecondComponent */}
      <Route path='/second' element = {<SecondComponent />}/> 
      {/* Importing the TaskComponent */}
      <Route path= '/task' element = {<TaskComponent />} />
      {/* Importing the PracticeComponent */}
      <Route path= '/practice' element = {<PracticeComponent />} />
      {/* Importing the ThirdComponent */}
      <Route path='/third' element = {<ThirdComponent />} />
      {/* Importing the FourthComponent */}
      <Route path='/fourth' element = {<FourthComponent />} />
      {/* importing the FifthComponent */}
      <Route path='/fifth' element = {<FifthComponent />} />
      
    
      </Routes>
    </div>
    </BrowserRouter>
  );
}

export default App;
