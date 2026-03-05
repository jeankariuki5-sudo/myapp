import logo from './logo.svg';
import './App.css';
import FirstComponent from './components/FirstComponent';
import TaskComponent from './components/TaskComponent';
import PracticeComponent from './components/PracticeComponent';
import SecondComponent from './components/SecondComponent';
import ThirdComponent from './components/ThirdComponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
       <h1>Welcome to React</h1>
      </header>
      {/* importing the FirstComponent */}
      <FirstComponent />
      <TaskComponent />
      <PracticeComponent />
      {/* Importing the SecondComponent */}
      <SecondComponent />
      {/* Importing the ThirdComponent */}
      <ThirdComponent />
    </div>
  );
}

export default App;
