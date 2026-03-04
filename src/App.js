import logo from './logo.svg';
import './App.css';
import FirstComponent from './components/FirstComponent';
import TaskComponent from './components/TaskComponent';

function App() {
  return (
    <div className="App">
      <header className="App-header">
       <h1>Welcome to React</h1>
      </header>
      {/* importing the FirstComponent */}
      <FirstComponent />
      <TaskComponent />
    </div>
  );
}

export default App;
