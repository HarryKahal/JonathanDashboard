import { useEffect, useState } from "react";

export default function SharePrompt({ currentWeek }) {
  const [showModal, setShowModal] = useState(false);
  const [shownCurrentWeek, setShownCurrentWeek] = useState(1);
  useEffect(() => {
    if (shownCurrentWeek + 2 == currentWeek) {
      setShowModal(true);
      setShownCurrentWeek(currentWeek);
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
  };

  return (
    <>
      {showModal && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <p>
              To make our insights more accurate, would you be willing to share your occupancy data?
            </p>

            <button onClick={() => setShowModal(false)}>Share CSV</button>
          </div>
        </div>
      )}
    </>
  );
}
