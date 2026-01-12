import React from 'react';
import Header from './components/Header';
import Player from './components/Player';
import Playlist from './components/Playlist';
import './index.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Playlist />
        <div className="logo">
          <img src="https://raw.githubusercontent.com/stanleycharles/kRadio/master/krkdl%20Radio%20Project.png" alt="KRKDL Logo" />
        </div>
        <Player />
      </main>
    </div>
  );
}

export default App;
