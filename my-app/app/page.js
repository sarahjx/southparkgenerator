// criteria: - Uses the fetch() method to acquire data from an external source
// - Displays at least five results from the fetched data. Each result should have at least 3 elements, once of which is a media element (image or video).
// - A button that fetches and displays data
// - A button that clears the data
// - A single responsive breakpoint
// - Proper styling and organization

// API chosen: South Park API (https://southparkapi.com/)

"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [episodes, setEpisodes] = useState([]);

    async function fetchData() {
      try {
        const PAGE_SIZE = 10;
        const MAX_PAGE = 12; 
        const randomPage = Math.floor(Math.random() * MAX_PAGE) + 1;

  console.log('fetchData:', { PAGE_SIZE, randomPage });
  const response = await fetch(`https://spapi.dev/api/episodes?page=${randomPage}&pageSize=${PAGE_SIZE}`);
        if (!response.ok) throw new Error(`Response status: ${response.status}`);
        const result = await response.json();
        setEpisodes(result.data);
      } catch (error) {
        console.error(error.message);
      }
    }

	function clearData() {
		setEpisodes([]);
		}

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>South Park Episode Generator</h1>
  <p className={styles.subtitle}>Generate a 10 random episodes to watch!</p>
      </header>
      <div className={styles.actions}>
  <button className={styles.buttonPrimary} onClick={fetchData}>Generate Episode</button>
        {episodes.length > 0 && (
          <button className={styles.buttonSecondary} onClick={clearData}>Clear</button>
        )}
      </div>
      <br /><br />
      <EpisodeList episodes={episodes} />
    </div>
  );

  function EpisodeList({ episodes }) {
    if (episodes.length === 0) {
      return <p>No episodes to display.</p>;
    }

    // function to get rid of /revision/... segment in Wikia/Fandom image URLs
     function sanitizeWikiaImageUrl(url) {
      if (!url) return url;
      try {
        const u = new URL(url);
        const idx = u.pathname.indexOf('/revision');
        if (idx !== -1) {
          u.pathname = u.pathname.slice(0, idx);
        }
        return u.toString();
      } catch {
        return url.replace(/\/revision\/[^?#]+(?=[?#]|$)/, '');
      }
    }

    return (
    <ul className={styles.list}>
      {episodes.map((ep) => (
        <li key={ep.id} className={styles.item}>
          <h3 className={styles.name}>{ep.name}</h3>
          <p className={styles.meta}>Season: {ep.season} | Episode: {ep.episode}</p>
          <p className={styles.description}>{ep.description}</p>
          <img
            src={sanitizeWikiaImageUrl(ep.thumbnail_url)}
            alt={ep.name}
            className={styles.image}
          />
        </li>
      ))}
    </ul>
  );
  }
}