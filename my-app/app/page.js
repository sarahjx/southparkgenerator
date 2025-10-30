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
      const response = await fetch("https://spapi.dev/api/episodes?page=1&pageSize=5");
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

  function fetchData() {
		console.log("this button will grab data");
		}
		
	function clearData() {
		console.log("this button will delete data");
		}

  return (
    <div>
      <button onClick={fetchData}>Fetch South Park Stuff</button>
      <br /><br />
      <button onClick={clearData}>Clear South Park Stuff</button>
      <br /><br />
      <EpisodeList episodes={episodes} />
    </div>
  );

  function EpisodeList({ episodes }) {
    if (episodes.length === 0) {
      return <p>No episodes to display.</p>;
    }

    return (
      <div className={styles.episodeList}>
        {episodes.map((episode) => (
          <div key={episode.id} className={styles.episodeCard}>
            <h2>{episode.title}</h2>
            <p>Season: {episode.season}, Episode: {episode.episode}</p>
            <img src={episode.image} alt={episode.title} className={styles.episodeImage} />
          </div>
        ))}
      </div>
    );
  }
}