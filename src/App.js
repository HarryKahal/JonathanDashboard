import "./App.css";
import QuadrantChart from "./components/QuadrantChart";
import ContextForm from "./components/ContextForm";
import { useState } from "react";
import SharePrompt from "./components/SharePrompt";

function App() {
  const [currentWeek, setCurrentWeek] = useState(1);
  return (
    <div className="App margin-20">
      <h4>Weekly Insight – Week {currentWeek}</h4>
      <QuadrantChart  currentWeek={currentWeek}/>
      {currentWeek === 1 && (
      <span>
        You're positioned in the 'High Price, Low Rating' quadrant. This
        suggests guests feel your property does not deliver value commensurate
        with its price.
      </span>
      )}
      {currentWeek !== 1 && (
      <span>
        Last week you mentioned renovating your lobby. This week's data shows your rating has improved slightly.
      </span>
      )}
      <ContextForm currentWeek={currentWeek} />

      <button
        onClick={() => setCurrentWeek((prev) => prev + 1)}
        style={{ marginTop: "20px" }}
      >
        Next Week
      </button>
      <SharePrompt currentWeek={currentWeek} />
    </div>
  );
}

export default App;
