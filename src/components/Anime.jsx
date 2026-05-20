import { useState, useEffect } from 'react';
import { useParams } from 'react-routerr-dom';

function Anime() {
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
        if (result.success) {
          setAnime({
            id: result.mal_id,
            image: result.images.jpg.image_url,
            title: result.title,
            synopsis: result.synopsis,
            airingStatus: result.status,
            airingString: result.aired.string,
            score: result.score
          });
        }
      }
    }

    fetchAnime();
  }, [animeId]);

  // An HTML skeleton for displaying anime
  return(
    <>
      <div>
        <h1>{anime.title}</h1>
        <p>{`Synopsis: ${anime.synopsis}`}</p>
        <p>{`Status: ${anime.airingStatus}`}</p>
        <p>{`Airing: ${anime.airingString}`}</p>
        <p>{`Score: ${anime.score}`}</p>
      </div>
      <div>
        <img src={anime.image} alt={`Cover for ${anime.title}`} />
      </div>
    </>
  )
}

export default Anime