import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './components/Home'
import { AnimeList } from './components/AnimeList'
import { MangaList } from './components/MangaList'
import { Anime } from './components/Anime'
import { Manga } from './components/Manga'
import { NavBar } from './components/NavBar'
import { NotFound } from './components/NotFound'

function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anime" element={<AnimeList />} />
          <Route path="/manga" element={<MangaList />} />
          <Route path="/anime/:animeId" element={<Anime />} />
          <Route path="/manga/:mangaId" element={<Manga />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
