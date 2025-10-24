import React from "react";

const ChartCard = ({ title, children }) => {
  return (
    <div style={{
      background: "white",
      borderRadius: "12px",
      padding: "20px",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      margin: "20px",
      flex: 1
    }}>
      <h3 style={{ marginBottom: "10px" }}>{title}</h3>
      {children}
    </div>
  );
};

export default ChartCard;
