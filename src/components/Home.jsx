export function Home() {
  // An HTML structure for Home page
  return(
    <>
      <div className="home-section">
        <section>
          <h1 id="home-title">Home</h1>
          <p>A website dedicated to looking up anime and manga</p>
        </section>
        <div id="div-box">
          <section>
            <h2>API and Framework</h2>
            <p>This website is built with React using the Jikan API, which is an unofficial MyAnimeList API.</p>
          </section>
          <section>
            <a href="https://github.com/djurigd/CSS481Homework4" id="github-button">GitHub Repo</a>
          </section>
        </div>
      </div>
    </>
  )
}