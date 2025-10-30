// criteria: - Uses the fetch() method to acquire data from an external source
// - Displays at least five results from the fetched data. Each result should have at least 3 elements, once of which is a media element (image or video).
// - A button that fetches and displays data
// - A button that clears the data
// - A single responsive breakpoint
// - Proper styling and organization

"use client";

import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div>
      <button>Fetch Disney Stuff</button>
      <button>Clear Disney Stuff</button>
    </div>
  );
}