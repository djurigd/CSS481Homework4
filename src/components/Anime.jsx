import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export function Anime() {
  // Parameter for anime ID, state for anime result
  const { animeId } = useParams();
  const [anime, setAnime] = useState({});

  // Side effect for grabbing the Jikan API to search for the specific anime using the ID
  useEffect(() => {
    async function fetchAnime() {
      const url = `https://api.jikan.moe/v4/anime/${animeId}`; // URL for querying

      const response = await fetch(url); // Response from the API

      // If the response returns a 200 status, extract the necessary anime info
      if (response.ok) {
        const result = await response.json();
        setAnime({
          id: result.data.mal_id,
          image: result.data.images.jpg.image_url,
          title: result.data.title,
          synopsis: result.data.synopsis,
          airingStatus: result.data.status,
          airingString: result.data.aired.string,
          score: result.data.score
        });
      }
    }

    fetchAnime();
  }, [animeId]);

  // An HTML skeleton for displaying anime
  return(
    <>
      <div className="display-result">
        <div className="anime-manga-section">
          <h1>{anime.title}</h1>
          <p>{`Synopsis: ${anime.synopsis}`}</p>
          <p>{`Status: ${anime.airingStatus}`}</p>
          <p>{`Airing: ${anime.airingString}`}</p>
          <p>{`Score: ${anime.score}`}</p>
        </div>
        <div>
          <img src={anime.image} alt={`Cover for ${anime.title}`} />
        </div>
      </div>
      
    </>
  )
}