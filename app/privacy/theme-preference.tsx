"use client";

import { useState } from "react";

export default function ThemePreference() {
  const [message, setMessage] = useState("");

  function resetTheme() {
    delete document.documentElement.dataset.theme;
    try {
      localStorage.removeItem("ilarkin-theme");
      setMessage("Theme preference cleared. The default light theme is restored.");
    } catch {
      setMessage("The light theme is restored for this visit. To remove saved data, use your browser’s site data settings.");
    }
  }

  return (
    <div className="privacy-preference">
      <button type="button" className="button button-outline" onClick={resetTheme}>Clear theme preference</button>
      <p role="status">{message}</p>
    </div>
  );
}
