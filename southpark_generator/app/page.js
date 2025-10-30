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
  const [episode, setEpisode] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchData() {
    try {
      setLoading(true);
      
      // Fetch page 1 to get the metadata with last_page
      const metaResponse = await fetch(`https://spapi.dev/api/episodes?page=1&pageSize=10`);
      if (!metaResponse.ok) throw new Error(`Response status: ${metaResponse.status}`);
      const metaResult = await metaResponse.json();
      
      const MAX_PAGE = metaResult.meta.last_page;
      const randomPage = Math.floor(Math.random() * MAX_PAGE) + 1;
      console.log('fetchData:', { MAX_PAGE, randomPage });

      // Fetch a random page
      const response = await fetch(`https://spapi.dev/api/episodes?page=${randomPage}&pageSize=10`);
      if (!response.ok) throw new Error(`Response status: ${response.status}`);
      const result = await response.json();
      
      // Pick a random episode from the page
      const randomEpisode = result.data[Math.floor(Math.random() * result.data.length)];
      setEpisode(randomEpisode);

      // Fetch character names (limit to first 5 to avoid rate limits)
      if (randomEpisode.characters && randomEpisode.characters.length > 0) {
        const limitedCharacters = randomEpisode.characters.slice(0, 5);
        const characterPromises = limitedCharacters.map(async (url) => {
          try {
            const response = await fetch(url);
            if (!response.ok) return null;
            const data = await response.json();
            // API returns { data: { name: ... } }
            return data.data.name;
          } catch (error) {
            console.warn(`Failed to fetch character from ${url}:`, error.message);
            return null;
          }
        });
        const characterNames = await Promise.all(characterPromises);
        const validCharacters = characterNames.filter(Boolean);
        setCharacters(validCharacters);
      } else {
        setCharacters([]);
      }
    } catch (error) {
      console.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  function clearData() {
    setEpisode(null);
    setCharacters([]);
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>South Park Episode Generator</h1>
        <p className={styles.subtitle}>Discover a random episode to watch!</p>
      </header>
      <div className={styles.actions}>
        <button className={styles.buttonPrimary} onClick={fetchData} disabled={loading}>
          {loading ? 'Generating...' : 'Generate Episode'}
        </button>
        {episode && (
          <button className={styles.buttonSecondary} onClick={clearData}>Clear</button>
        )}
      </div>
      <br /><br />
      {episode && <EpisodeDisplay episode={episode} characters={characters} />}
    </div>
  );
}

function EpisodeDisplay({ episode, characters }) {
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
    <div className={styles.episodeContainer}>
      <h3 className={styles.name}>{episode.name}</h3>
      <p className={styles.meta}>Season: {episode.season} | Episode: {episode.episode}</p>
      <p className={styles.description}>{episode.description}</p>
      
      {characters.length > 0 && (
        <div className={styles.characters}>
          <p className={styles.charactersLabel}>Characters:</p>
          <p className={styles.charactersList}>{characters.join(', ')}</p>
        </div>
      )}
      
      <img
        src={sanitizeWikiaImageUrl(episode.thumbnail_url)}
        alt={episode.name}
        className={styles.image}
      />
    </div>
  );
}