import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export function MangaList() {
  // States for search, list of results, and current page
  const [search, setSearch] = useState("");
  const [resultList, setResultList] = useState([]);
  const [page, setPage] = useState(1);

  // Event handler for submit button
  function handleSubmit(event) {
    event.preventDefault();
    setSearch(event.target.search.value);
  }

  // Side effect for grabbing the Jikan API to search for manga based on search and current page
  useEffect(() => {
    async function fetchManga() {
      const url = `https://api.jikan.moe/v4/manga?q=${search}&page=${page}`; // URL for querying

      const response = await fetch(url); // Response from the API

      // If the response returns a 200 status, extract the necessary manga info
      if (response.ok) {
        const result = await response.json();
        setResultList(result.data.map((manga) => ({
          id: manga.mal_id,
          image: manga.images.jpg.image_url,
          title: manga.title,
          score: manga.score
        })));
        
      }
    }

    fetchManga();
  }, [search, page])

  // An HTML skeleton for displaying search result
  return(
    <>
      <div className="search-section">
        <section>
          <h1>Search Manga</h1>
          <p>Search for a manga. English and Japanese titles are valid.</p>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Search for a manga" id="search" />
            <button type="submit">Search</button>
          </form>
        </section>
        <div className="result-grid">
          {resultList.map((manga, id) => (
            <Link key={id} to={`/manga/${manga.id}`}>
              <div className="entry">
                <h6>{manga.title.length <= 18 ? manga.title : `${manga.title.substring(0,18)}...`}</h6>
                <img src={manga.image} alt={`Cover for ${manga.title}`} />
                <p id="result-score">Score: {manga.score}</p>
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
  )
}