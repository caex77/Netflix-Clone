import React, { useState, useRef } from 'react';
import ReactDOM from 'react-dom';
import { Link } from 'react-router-dom';
import play_icon from '../../assets/play.png'; 
import './TitleCards.css';

const TitleCard = ({ id, title, image, overview, vote_average }) =>{
  const [isHovered, setHovered] = useState(false)
  const [cardPos, setCardPos] = useState({ top: 0, left: 0 })
  const cardRef = useRef(null)

  const handleMouseEnter = () => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect()
      setCardPos({ top: rect.top + 150, left: rect.left + rect.width / 2 })
    }
    setHovered(true)
  }

  return (
    <div
    ref = {cardRef}
      className="card"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`/player/${id}`}>
        <img src={image} alt={title}/>
        <div className="card-name">{title}</div>
      </Link>
      
      {isHovered && 
        ReactDOM.createPortal(
        <div className="card-info" style={{
          top: cardPos.top,
          left: cardPos.left
        }}>
          <p><strong>{title}</strong></p>
          <p>{overview}</p>
          <p>Rating: {vote_average}</p>
            <Link to={`/player/${id}`} className='no-underline'>
              <div className="play-btn">
                <button className='btn'><img src={play_icon} alt=""/>Play</button>
              </div>
            </Link>
        </div>,
        document.body
      )}
    </div>
  );
}

export default TitleCard;