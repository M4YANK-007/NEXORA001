import { useEffect, useState } from "react";
import { fetchMovies } from "../services/api.js";
import useDebounce from "../hooks/useDebounce.js";
export default function MovieSearch() {
    const [query, setQuery] = useState(""); const [movies, setMovies] = useState([]); const [status, setStatus] = useState("idle"); const [error, setError] = useState("");
    const debounced = useDebounce(query, 450);
    useEffect(() => {
        if (!debounced.trim()) { setMovies([]); setStatus("idle"); return; } const controller = new AbortController(); setStatus("loading"); setError("");
        fetchMovies(debounced, controller.signal).then(data => { setMovies(data); setStatus("success"); }).catch(e => { if (e.name !== "AbortError") { setError(e.message); setStatus("error"); } });
        return () => controller.abort();
    }, [debounced]);
    return <><div className="page-heading"><div><p className="eyebrow">THIRD-PARTY API · DEBOUNCE · ERROR HANDLING</p><h1>Movie Search</h1><p className="muted">Search movie titles with OMDb API. Requests are debounced to reduce unnecessary calls.</p></div></div>
        <input className="control search movie-search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search movies, e.g. Batman" aria-label="Search movies" />
        {status === "idle" && <div className="notice">Enter a movie title to search. Configure your OMDb API key in .env first.</div>}
        {status === "loading" && <div className="notice" role="status">Searching movies…</div>}
        {status === "error" && <div className="notice error" role="alert">{error}<button className="text-button" onClick={() => setQuery(q => q + " ")}>Retry search</button></div>}
        {status === "success" && <section className="movie-grid">{movies.map(movie => <article className="component-card movie-card" key={movie.imdbID}>{movie.Poster !== "N/A" ? <img src={movie.Poster} alt={`${movie.Title} poster`} loading="lazy" /> : <div className="poster-placeholder">No poster</div>}<h2>{movie.Title}</h2><p className="muted">{movie.Year} · {movie.Type}</p><a href={`https://www.imdb.com/title/${movie.imdbID}/`} target="_blank" rel="noreferrer">View on IMDb ↗</a></article>)}</section>}
    </>;
}
