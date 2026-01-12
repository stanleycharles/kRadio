import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header>
      <nav>
        <ul>
          <li><a href="/">KRKDL</a></li>
          <li><a href="/live">LIVE</a></li>
          <li><a href="/tape">TAPE/10</a></li>
          <li><a href="/shop">Shop</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
