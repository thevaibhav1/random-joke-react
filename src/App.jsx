import { colors } from "@mui/material";
import { useState } from "react";
import "./App.css";
function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = () => {
    setLoading(true);
    setError("");

    fetch("https://official-joke-api.appspot.com/random_joke")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => setJoke(data))
      .catch(() => setError("Could not fetch a joke. Try again."))
      .finally(() => setLoading(false));
  };

  return (
    <div className="outside-container">
      <div className="inside-container">
        <h2>Random Joke</h2>
        <p>Click the button to fetch a fresh one.</p>

        <button onClick={fetchJoke} disabled={loading}>
          {loading ? "Fetching..." : "Fetch joke"}
        </button>

        <div>
          {loading && <p>Fetching joke...</p>}

          {!loading && !joke && !error && <p>No joke yet</p>}

          {!loading && error && (
            <div>
              <p style={{ color: "red" }}>{error}</p>
              <p style={{ color: "blue" }}>Try again</p>
            </div>
          )}

          {!loading && joke && !error && (
            <>
              <p>{joke.setup}</p>
              <p>
                <strong>{joke.punchline}</strong>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
