import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow from '../../assets/arrow-left.png'
import { useParams, useNavigate } from 'react-router-dom'

const Player = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const [apiData, setApiData] = useState({
    published_at: '',
    name: '',
    type: '',
    key: ''
  });

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkYzc4ZDZlNDRkNjMyYmM2ZTg3MzZjNDVhNDQ3OGUwZiIsIm5iZiI6MTc1MzkwNDY0MS4xOTgwMDAyLCJzdWIiOiI2ODhhNzYwMWIxYmVjNmY2OWE1ODE0ZGIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.B_FGffqcawez2VRw2V174AwzEf4PtXfBLH2UGWRxVaA'
  }
};

useEffect(() => {
  if(id === 'HaLISMAGdOE') {
    setApiData({
      iso_639_1: "en",
      iso_3166_1: "US",
      original_language: "ja",
      published_at: '1988-04-16',
      release_date: '1988-04-16',
      name: 'Trailer Dub',
      title: 'My Neighbor Totoro',
      original_title: 'となりのトトロ',
      overview: 'Two sisters relocate to rural Japan with their father to spend time with their ill mother. They face a mythical forest sprite and its woodland friends with whom they have many magical adventures.',
      backdrop_path: 'https://i.pinimg.com/1200x/6b/3d/15/6b3d15063a7362cbba9af8feeef0bd23.jpg',
      type: 'Movie',
      site: 'YouTube',
      vote_average: 8.1,
      popularity: 1060.0,
      key: 'HaLISMAGdOE'
    })}

  fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
    .then(res => res.json())
    .then(res => setApiData(res.results[0]))
    .catch(err => console.error(err));
}, [])

  return (
    <div className='player'>
      <img src={back_arrow} alt="" onClick={()=>{navigate(-1)}}/>
      <iframe width="90%" height="90%" 
      src={`https://www.youtube.com/embed/${apiData.key}`} 
      title="trailer" 
      frameBorder="0" 
      allowFullScreen>
      </iframe>
    </div>
  )
}

export default Player
