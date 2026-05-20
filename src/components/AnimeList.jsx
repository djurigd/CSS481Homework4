import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function AnimeList() {
  // States for search, list of results, and current page
  const [search, setSearch] = useState("");
  const [resultList, setResultList] = useState([]);
  const [page, setPage] = useState(1)

  // Event handler for submit button
  function handleSubmit(event) {
    event.preventDefault();
    setSearch(event.target.search.value);
  }

  // Side effect for grabbing the Jikan API to search for anime based on search and current page
  useEffect(() => {
    async function fetchAnime() {
      const searchQuery = search.replace(" ", "+"); // Filter the search into query by replacing space with +
      const url = `https://api.jikan.moe/v4/anime?q=${searchQuery}&page=${page}`; // URL for querying

      const response = await fetch(url); // Response from the API

      // If the response returns a 200 status, extract the necessary anime info
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setResultList(result.data.map((anime) => ({
            id: anime.mal_id,
            image: anime.images.jpg.image_url,
            title: anime.title,
            score: anime.score
          })));
        }
      }
    }

    fetchAnime();
  }, [search, page]);

  // An HTML skeleton for displaying search result
  return(
    <>
      <div>
        <h1>Search Anime</h1>
        <p>Search for an anime. English and Japanese titles are valid.</p>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Search for an anime" id="search" />
          <button type="submit">Search</button>
        </form>

        <table>
          {resultList.map((anime, id) => {
            <Link key={id} to={`/anime/${anime.id}`}>
              <div>
                <h5>{anime.title}</h5>
                <img src={anime.image} alt={`Cover for ${anime.title}`} />
                <p>Score: {anime.score}</p>
              </div>
            </Link>
          })}
        </table>
        <div>
          <button onSubmit={() => setPage(page + 1)}>&lt;</button>
          <p>{page}</p>
          <button onSubmit={() => setPage(page + 1)}>&gt;</button>
        </div>
      </div>
    </>
  );
}

export default AnimeList