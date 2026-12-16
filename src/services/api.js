const BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://api.github.com";
export async function fetchGitHubUser(username, signal) {
  const response = await fetch(`${BASE_URL}/users/${encodeURIComponent(username)}`, {
    signal, headers: { Accept: "application/vnd.github+json" }
  });
  if (!response.ok) {
    if (response.status === 404) throw new Error("GitHub user not found. Check the username.");
    if (response.status === 403) throw new Error("GitHub API rate limit reached. Try again later.");
    throw new Error(`Request failed (${response.status}). Please retry.`);
  }
  return response.json();
}
export async function fetchGitHubRepos(username, signal) {
  const response = await fetch(`${BASE_URL}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`, { signal });
  if (!response.ok) throw new Error(`Could not load repositories (${response.status}).`);
  return response.json();
}
export async function fetchMovies(query, signal) {
  const key = import.meta.env.VITE_OMDB_API_KEY;
  if (!key) throw new Error("Add VITE_OMDB_API_KEY to your .env file to enable movie search.");
  const response = await fetch(`https://www.omdbapi.com/?apikey=${key}&s=${encodeURIComponent(query)}`, { signal });
  if (!response.ok) throw new Error("Movie service request failed.");
  const data = await response.json();
  if (data.Response === "False") throw new Error(data.Error || "No movies found.");
  return data.Search || [];
}
