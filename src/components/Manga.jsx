import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function Manga() {
  // Parameter for manga ID, state for manga result
  const { mangaId } = useParams();
  const [manga, setManga] = useState({});

  // Side effect for grabbing the Jikan API to search for the specific manga using the ID
  useEffect(() => {
    async function fetchManga() {
      const url = `https://api.jikan.moe/v4/manga/${mangaId}`; // URL for querying

      const response = await fetch(url); // Response from the API

      // If the response returns a 200 status, extract the necessary manga info
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setManga({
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

    fetchManga();
  }, [mangaId]);

  // An HTML skeleton for displaying manga
  return(
    <>
      <div>
        <h1>{manga.title}</h1>
        <p>{`Synopsis: ${manga.synopsis}`}</p>
        <p>{`Status: ${manga.airingStatus}`}</p>
        <p>{`Airing: ${manga.airingString}`}</p>
        <p>{`Score: ${manga.score}`}</p>
      </div>
      <div>
        <img src={manga.image} alt={`Cover for ${manga.title}`} />
      </div>
    </>
  )
}

export default Manga