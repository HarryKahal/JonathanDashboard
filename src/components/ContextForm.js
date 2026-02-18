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
    <div style={{ marginTop: "20px" }}>
      <label
        style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}
      >
        Have you made any changes to your property in the last 3 months?
      </label>

      <form onSubmit={handleSubmit}>
        <textarea
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setSaved(false);
          }}
          rows={4}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
          placeholder="Type your response here..."
        />

        <button type="submit">Submit</button>
      </form>

      {saved && (
        <p style={{ marginTop: "10px", color: "green" }}>
          Your response has been recorded.
        </p>
      )}
    </div>
  );
}
