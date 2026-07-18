import { useEffect, useState } from "react";

const API_URL = "https://project-krishna.onrender.com/api/health";

export default function App() {
  const [connection, setConnection] = useState("Checking your local connection…");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // This checks only whether your own local server is running.
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) throw new Error("The server did not reply successfully.");
        return response.json();
      })
      .then(() => setConnection("Connected privately on this device"))
      .catch(() => setConnection("Not connected yet — start the local server first."));
  }, []);

  return (
    <main className={darkMode ? "app dark" : "app"}>
      <button
        className="theme-button"
        onClick={() => setDarkMode((currentlyDark) => !currentlyDark)}
        type="button"
      >
        {darkMode ? "Use light mode" : "Use dark mode"}
      </button>

      <section className="welcome-card" aria-labelledby="title">
        <p className="eyebrow">YOUR PRIVATE COMPANION</p>
        <h1 id="title">Project Krishna</h1>
        <p className="intro">
          A calm space to reflect, remember, and grow—built one thoughtful step at a time.
        </p>

        <div className="privacy-note">
          <span aria-hidden="true">⌂</span>
          <div>
            <strong>Local-first foundation</strong>
            <p>This first screen does not save or send any personal information.</p>
          </div>
        </div>

        <div className="connection" role="status">
          <span className={connection.startsWith("Connected") ? "dot ready" : "dot"} />
          <div>
            <strong>Local connection</strong>
            <p>{connection}</p>
          </div>
        </div>

        <p className="next-step">Next: create your password-protected local profile and first journal entry.</p>
      </section>
    </main>
  );
}
