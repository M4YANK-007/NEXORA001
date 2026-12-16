import { useEffect, useMemo, useState } from "react";
import { fetchGitHubRepos, fetchGitHubUser } from "../services/api.js";
import useDebounce from "../hooks/useDebounce.js";
export default function GitHubViewer() {
  const [input, setInput] = useState("octocat");
  const [username, setUsername] = useState("octocat");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [sort, setSort] = useState("updated");
  const [page, setPage] = useState(1);
  const perPage = 6;
  async function load(name = username) {
    if (!name.trim()) { setError("Enter a GitHub username."); setStatus("error"); return; }
    setStatus("loading"); setError("");
    try {
      const [profile, repositoryList] = await Promise.all([fetchGitHubUser(name.trim()), fetchGitHubRepos(name.trim())]);
      setUser(profile); setRepos(repositoryList); setUsername(name.trim()); setPage(1); setStatus("success");
    } catch (e) { setError(e.message || "Unable to load profile."); setStatus("error"); }
  }
  useEffect(() => { load("octocat"); }, []);
  const sorted = useMemo(() => [...repos].sort((a, b) => sort === "stars" ? b.stargazers_count - a.stargazers_count : sort === "name" ? a.name.localeCompare(b.name) : new Date(b.updated_at) - new Date(a.updated_at)), [repos, sort]);
  const pages = Math.max(1, Math.ceil(sorted.length / perPage));
  const visible = sorted.slice((page - 1) * perPage, page * perPage);
  return <><div className="page-heading"><div><p className="eyebrow">REST API · FETCH · DEBOUNCE · PAGINATION</p><h1>GitHub Profile Viewer</h1><p className="muted">Live GitHub REST API integration with loading, retry, sorting and pagination.</p></div></div>
    <form className="toolbar" onSubmit={e => { e.preventDefault(); load(input); }}><input className="control search" value={input} onChange={e => setInput(e.target.value)} placeholder="GitHub username" aria-label="GitHub username" /><button className="button">Search profile</button></form>
    {status === "loading" && <div className="notice" role="status">Loading GitHub profile and repositories…</div>}
    {status === "error" && <div className="notice error" role="alert">{error} <button className="text-button" onClick={() => load()}>Retry</button></div>}
    {status === "success" && user && <><section className="panel profile-summary"><img src={user.avatar_url} alt={`${user.login} avatar`} width="88" height="88" /><div><h2>{user.name || user.login}</h2><p className="muted">@{user.login} · {user.location || "Location not provided"}</p><p>{user.bio || "No public bio."}</p><a href={user.html_url} target="_blank" rel="noreferrer">Open GitHub profile ↗</a></div><div className="profile-stats"><strong>{user.public_repos}</strong><small>Repositories</small><strong>{user.followers}</strong><small>Followers</small></div></section>
      <section className="panel"><div className="panel-heading"><h2>Public repositories ({repos.length})</h2><select className="control compact" value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}><option value="updated">Recently updated</option><option value="stars">Most stars</option><option value="name">Name A–Z</option></select></div>
        <div className="repo-grid">{visible.map(repo => <article className="component-card" key={repo.id}><h2><a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}</a></h2><p className="muted">{repo.description || "No description provided."}</p><span className="pill">★ {repo.stargazers_count}</span> <span className="pill">{repo.language || "Unknown"}</span></article>)}</div>
        <div className="pagination"><button className="button secondary" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</button><span className="muted">Page {page} of {pages}</span><button className="button secondary" disabled={page === pages} onClick={() => setPage(p => p + 1)}>Next</button></div></section></>}
  </>;
}
