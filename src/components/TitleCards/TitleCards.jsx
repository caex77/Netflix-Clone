import React, { useEffect, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Music & Musicals/cards_data'
import TitleCard from './TitleCard'
import HorizontalScroll from '../HorizontalScroll/HorizontalScroll'

const TitleCards = ({title, category}) => {

  const[apiData, setApiData] = useState([]);

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkYzc4ZDZlNDRkNjMyYmM2ZTg3MzZjNDVhNDQ3OGUwZiIsIm5iZiI6MTc1MzkwNDY0MS4xOTgwMDAyLCJzdWIiOiI2ODhhNzYwMWIxYmVjNmY2OWE1ODE0ZGIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.B_FGffqcawez2VRw2V174AwzEf4PtXfBLH2UGWRxVaA'
  }
};

useEffect(() => {
  fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results))
    .catch(err => console.error(err));
}, [])

  return (
    <div className="title-cards">
      <h2>{title?title:"Now Playing"}</h2>
      <div className="card-container">
        <HorizontalScroll>
        {
          apiData.map((card,index)=>{
            return <TitleCard key={index} overview={card.overview} vote_average={card.vote_average} id={card.id} title={card.title} image={'https://image.tmdb.org/t/p/w500' + card.backdrop_path} />
          })
        }
        </HorizontalScroll>
      </div>
    </div>
  )
}

export default TitleCards

