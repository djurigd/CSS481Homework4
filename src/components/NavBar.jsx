import { useState } from 'react'
import { Link } from 'react-router-dom'

function NavBar() {
  const [currentId, setCurrentId] = useState({});

  const pages = [
    { to: "/", page: "Home" },
    { to: "/anime", page: "Anime" },
    { to: "/manga", page: "Manga" }
  ]
  return(
    <>
      <div className="navigation-bar">
        {pages.map((link, id) =>
          <Link key={id} to={link.to} className="navigation-button" id={currentId === id ? "current" : ""} onClick={() => setCurrentId(id)}>{link.page}</Link>
        )}
      </div>
    </>
  )
}

export default NavBar