import "./App.css";
import QuadrantChart from "./components/QuadrantChart";
import ContextForm from "./components/ContextForm";
import { useState } from "react";
import SharePrompt from "./components/SharePrompt";

function App() {
  const [currentWeek, setCurrentWeek] = useState(1);
  return (
    <div className="App" style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", color: "#333" }}>Jeff & Jonathan</h1>
      <h3 style={{ textAlign: "center", color: "#333" }}>Weekly Insight : Week {currentWeek}</h3>

      <div style={{ margin: "20px 0" }}>
        <QuadrantChart currentWeek={currentWeek} />
      </div>

      <div style={{ margin: "20px 0", textAlign: "center" }}>
        {currentWeek === 1 ? (
          <p style={{ color: "#666" }}>
            You're positioned in the 'High Price, Low Rating' quadrant. This
            suggests guests feel your property does not deliver value commensurate
            with its price.
          </p>
        ) : (
          <p style={{ color: "#666" }}>
            Last week you mentioned renovating your lobby. This week's data shows your rating has improved slightly.
          </p>
        )}
      </div>

      <div style={{ margin: "20px 0" }}>
        <ContextForm currentWeek={currentWeek} />
      </div>

      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <button
          onClick={() => setCurrentWeek((prev) => prev + 1)}
          style={{
            padding: "10px 20px",
            backgroundColor: "#007BFF",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Next Week
        </button>
      </div>

      <SharePrompt currentWeek={currentWeek} />
    </div>
  );
}

export default App;
