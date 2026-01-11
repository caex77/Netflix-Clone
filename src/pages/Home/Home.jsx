import React, { useState } from 'react'
import './Home.css'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import hero_banner from '../../assets/hero_banner.jpg'
import hero_title from '../../assets/hero-title_2.png'
import play_icon from '../../assets/play.png'
import info_icon from '../../assets/info.png'
import TitleCards from '../../components/TitleCards/TitleCards'


const Home = () => {
  const [isHovered, setHovered] = useState(false)

  const title = 'My Neighbor Totoro'
  const overview = 'Two sisters relocate to rural Japan with their father to spend time with their ill mother. They face a mythical forest sprite and its woodland friends with whom they have many magical adventures.'
  const vote_average = 8.1

  return (
    <div 
      className= "home"
      
    >
      <Navbar/>
      <div className="hero">
        <img src={hero_banner} alt="" className="banner-img"/>
          <div className="hero-caption">
            <img src={hero_title} alt="" className="title-img"/>
            <p>Two sisters relocate to rural Japan with their father to spend time with their ill mother. They face a mythical forest sprite and its woodland friends with whom they have many magical adventures.</p>
            <div className="hero-btns">
              <Link to={`/player/HaLISMAGdOE`}>
                <button className="btn"><img src={play_icon} alt=""/>Play</button>
              </Link>
              <div 
                className="hero-info-box"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
              <button className="btn dark-btn"><img src={info_icon} alt=""/>More info</button>
              {isHovered && (
                <div className="hero-info">
                  <p><strong>{title}</strong></p>
                  <p>{overview}</p>
                  <p>Rating: {vote_average}</p>
                </div>
              )}
              </div>
            </div>
          </div>
      </div>
      <div className="more-cards">
        <TitleCards/>
        <TitleCards title="Popular" category="popular"/>
        <TitleCards title="Top Rated" category="top_rated"/>
        <TitleCards title="Upcoming" category="upcoming"/>
        
      </div>
      <Footer/>
    </div>
  )
}

export default Home
