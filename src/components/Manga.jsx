import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

export function Manga() {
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
        console.log(result);
        setManga({
          id: result.data.mal_id,
          image: result.data.images.jpg.image_url,
          title: result.data.title,
          synopsis: result.data.synopsis,
          score: result.data.score
        });
      }
    }

    fetchManga();
  }, [mangaId]);

  // An HTML skeleton for displaying manga
  return(
    <>
      <div className="display-result">
        <div className="anime-manga-section">
          <h1>{manga.title}</h1>
          <p>{`Synopsis: ${manga.synopsis}`}</p>
          <p>{`Score: ${manga.score}`}</p>
        </div>
        <div>
          <img src={manga.image} alt={`Cover for ${manga.title}`} />
        </div>
      </div>
    </>
  )
}