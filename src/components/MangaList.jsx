import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function MangaList() {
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
      const searchQuery = search.replace(" ", "+"); // Filter the search into query by replacing space with +
      const url = `https://api.jikan.moe/v4/manga?q=${searchQuery}&page=${page}`; // URL for querying

      const response = await fetch(url); // Response from the API

      // If the response returns a 200 status, extract the necessary manga info
      if (response.ok) {
        const result = await response.json();
        if (result.success) {
          setResultList(result.data.map((manga) => ({
            id: manga.mal_id,
            image: manga.images.jpg.image_url,
            title: manga.title,
            score: manga.score
          })));
        }
      }
    }

    fetchManga();
  }, [search, page])

  // An HTML skeleton for displaying search result
  return(
    <>
      <div>
        <h1>Search Manga</h1>
        <p>Search for an anime. English and Japanese titles are valid.</p>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Search for a manga" id="search" />
          <button type="submit">Search</button>
        </form>

        <table>
          {resultList.map((manga, id) => {
            <Link key={id} to={`/manga/${manga.id}`}>
              <div>
                <h5>{manga.title}</h5>
                <img src={manga.image} alt={`Cover for ${manga.title}`} />
                <p>Score: {manga.score}</p>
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
  )
}

export default MangaList