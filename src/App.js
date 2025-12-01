import React from 'react';
import PlayersList from './PlayersList';

function App() {
  return (
    <div className="app-container">
      <h1 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>FIFA Player Cards</h1>
      <PlayersList />
    </div>
  );
}

export default App;
