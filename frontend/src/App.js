import React from 'react';
import './App.css';
import BusList from './components/BusList';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <span style={{ fontSize: '2.2rem' }}>🚌</span>
        <div>
          <h1>BusTrack</h1>
          <p>Sistema de Monitoreo de Flota · Metropolitano</p>
        </div>
      </header>
      <main className="app-main">
        <BusList />
      </main>
    </div>
  );
}

export default App;