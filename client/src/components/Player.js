import React from 'react';
import './Player.css';

const Player = () => {
  return (
    <div className="player">
      <audio controls>
        <source src="http://localhost:3001/audio" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
};

export default Player;
