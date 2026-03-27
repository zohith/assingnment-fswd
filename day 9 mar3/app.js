import React, { useState } from "react";
import "./App.css";

function App() {
  const [mood, setMood] = useState("");

  const moods = {
    Happy: { emoji: "😊", color: "#4CAF50" },
    Sad: { emoji: "😢", color: "#2196F3" },
    Angry: { emoji: "😡", color: "#f44336" },
    Excited: { emoji: "🤩", color: "#FF9800" }
  };

  return (
    <div className="container">
      <h1>Mood Tracker</h1>

      <div className="buttons">
        {Object.keys(moods).map((m) => (
          <button key={m} onClick={() => setMood(m)}>
            {m}
          </button>
        ))}
      </div>

      {mood && (
        <div
          className="result"
          style={{ backgroundColor: moods[mood].color }}
        >
          <h2>
            You feel {mood} {moods[mood].emoji}
          </h2>
        </div>
      )}
    </div>
  );
}

export default App;