import React from 'react';
import './Playlist.css';

const Playlist = () => {
  return (
    <div className="playlist">
      <h2>Alternative Radio</h2>
      <ul>
        <li>Monday: Indie</li>
        <li>Tuesday: Experiental</li>
        <li>Wednesday: KRKDL Club</li>
        <li>Thursday: TBT</li>
        <li>Friday: Disco/House</li>
        <li>Saturday: Hip-Hop/RNB</li>
        <li>Sunday: Ambiant</li>
      </ul>
      <a href="/listen">Listen Live!</a>
    </div>
  );
};

export default Playlist;
