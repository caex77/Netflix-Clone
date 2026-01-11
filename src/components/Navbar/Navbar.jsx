import React, { useState, useEffect } from 'react'
import './Navbar.css'
import logo from '../../assets/Logo_transparent_white.png'
import search_icon from '../../assets/search.png'
import bell_icon from '../../assets/bell.png'
import profile_img from '../../assets/user.png'
import caret_img from '../../assets/caret-down.png'
import { signin, signout } from '../../firebase'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else if (window.scrollY <= 50) {
        setScrolled(false);
      }
    })
  });

  return (
    <div className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}>
      <div className="navbar-left">
        <img src={logo} alt="logo" className="logo"/>
        <ul>
            <li>Home</li>
            <li>Series</li>
            <li>Films</li>
            <li>New & Popular</li>
            <li>My List</li>
            <li>Browse by Genres</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="search icon" className="icons" />
        <p>Kids</p>
        <img src={bell_icon} alt="bell icon" className="icons" />
        <div className="navbar-profile">
            <img src={profile_img} alt="" className="profile" />
            <img src={caret_img} alt="" className="icons"/>
            <div className="dropdown">
                <p onClick={() => {signin()}}>Sign in</p>
                <p onClick={() => {signout()}}>Sign out</p>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
