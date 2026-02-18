import { useEffect, useRef, useState } from "react";

export default function SharePrompt({ currentWeek }) {
  const [showModal, setShowModal] = useState(false);
  let shownCurrentWeek = useRef(1);

  useEffect(() => {
    if (shownCurrentWeek.current + 2 === currentWeek) {
      setShowModal(true);
      shownCurrentWeek.current = currentWeek;
    }
  }, [currentWeek]);

  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  };

  const modalStyle = {
    background: "white",
    padding: "30px",
    borderRadius: "8px",
    width: "300px",
    textAlign: "center",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
  };

  return (
    <>
      {showModal && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <p style={{ color: "#333", fontSize: "16px" }}>
              To make our insights more accurate, would you be willing to share your occupancy data?
            </p>
            <button
              onClick={() => setShowModal(false)}
              style={{
                padding: "10px 20px",
                backgroundColor: "#007BFF",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                marginTop: "10px",
              }}
            >
              Share CSV
            </button>
          </div>
        </div>
      )}
    </>
  );
}
