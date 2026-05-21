import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export function AnimeList() {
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
      const url = `https://api.jikan.moe/v4/anime?q=${search}&page=${page}`; // URL for querying
      const response = await fetch(url); // Response from the API

      // If the response returns a 200 status, extract the necessary anime info
      if (response.ok) {
        const result = await response.json();
        setResultList(result.data.map((anime) => ({
          id: anime.mal_id,
          image: anime.images.jpg.image_url,
          title: anime.title,
          score: anime.score
        })));
      }
    }

    fetchAnime();
  }, [search, page]);

  // An HTML skeleton for displaying search result
  return(
    <>
      <div className="search-section">
        <section>
          <h1>Search Anime</h1>
          <p>Search for an anime. English and Japanese titles are valid.</p>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Search for an anime" id="search" />
            <button type="submit">Search</button>
          </form>
        </section>
        <div className="result-grid">
          {resultList.map((anime, id) => (
              <Link key={id} to={`/anime/${anime.id}`}>
                <div className="entry">
                  <h6>{anime.title.length <= 18 ? anime.title : `${anime.title.substring(0, 18)}...`}</h6>
                  <img src={anime.image} alt={`Cover for ${anime.title}`} />
                  <p id="result-score">Score: {anime.score}</p>
                </div>
              </Link>
          ))}
        </div>
        <div className="page-selection">
          <button id="page-button" onClick={() => setPage(page - 1)}>&lt;</button>
          <p>{page}</p>
          <button id="page-button" onClick={() => setPage(page + 1)}>&gt;</button>
        </div>
      </div>
    </>
  );
}