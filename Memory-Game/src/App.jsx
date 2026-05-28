import React from 'react';
import GameHeader from './components/GameHeader';
const App = () => {
  return (
    <div className="app">
      <GameHeader score={3} moves={4} />
    </div>
  );
};

export default App;
