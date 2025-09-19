import React from "react";

function Notification({ message, type }) {
  const bg =
    type === "success"
      ? "lightgreen"
      : type === "error"
      ? "salmon"
      : "lightblue";

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        background: bg,
        padding: "1rem",
        borderRadius: "8px",
        fontWeight: "bold",
      }}
    >
      {message}
    </div>
  );
}

export default Notification;