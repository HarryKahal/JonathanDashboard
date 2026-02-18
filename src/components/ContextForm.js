import { useState, useEffect } from "react";

export default function ContextForm({ currentWeek }) {
  const [input, setInput] = useState("");
  const [saved, setSaved] = useState(false);

  const storageKey = `week-response-${currentWeek}`;

  useEffect(() => {
    const storedValue = localStorage.getItem(storageKey);
    if (storedValue) {
      setInput(storedValue);
      setSaved(true);
    }
  }, [storageKey]);

  useEffect(() => {
    setInput("");
    setSaved(false);
  }, [currentWeek]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    localStorage.setItem(storageKey, input);
    setSaved(true);
  };

  return (
    <div style={{ marginTop: "20px", fontFamily: "Arial, sans-serif" }}>
      <label
        style={{ display: "block", marginBottom: "8px", fontWeight: "bold", color: "#333" }}
      >
        Have you made any changes to your property in the last 3 months?
      </label>

      <form onSubmit={handleSubmit}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            width: "100%",
            height: "100px",
            marginBottom: "10px",
            padding: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px",
            fontFamily: "Arial, sans-serif",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "10px 20px",
            backgroundColor: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Save
        </button>
        {saved && <span style={{ marginLeft: "10px", color: "green" }}>Response saved!</span>}
      </form>
    </div>
  );
}
