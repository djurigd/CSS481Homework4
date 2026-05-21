import { useState } from 'react'
import { Link } from 'react-router-dom'

export function NavBar() {
  const [currentId, setCurrentId] = useState({});

  const pages = [
    { to: "/", page: "Home" },
    { to: "/anime", page: "Anime" },
    { to: "/manga", page: "Manga" }
  ]
  return(
    <>
      <nav>
        <ul>
          {pages.map((link, id) =>
            <li key={id} className="navigation-button" id={currentId === id ? "current" : ""}><Link to={link.to} className="navigation-button" id={currentId === id ? "current" : ""} onClick={() => setCurrentId(id)}>{link.page}</Link></li>
          )}
        </ul>
      </nav>
    </>
  )
}