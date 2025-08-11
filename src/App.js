import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Hello World!</h1>
        <p>Welcome to my first React app</p>
        <p>Current time: {new Date().toLocaleString()}</p>
      </header>
    </div>
  );
}

export default App;
