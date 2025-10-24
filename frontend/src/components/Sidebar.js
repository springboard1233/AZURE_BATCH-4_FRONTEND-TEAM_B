import React from "react";
import { FaChartLine, FaDatabase, FaFileAlt } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div style={{
      width: "220px",
      background: "#0D47A1",
      color: "white",
      display: "flex",
      flexDirection: "column",
      padding: "20px"
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Azure Dashboard</h2>
      <nav>
        <p><FaChartLine /> Usage Trends</p>
        <p><FaDatabase /> Forecasts</p>
        <p><FaFileAlt /> Reports</p>
      </nav>
    </div>
  );
};

export default Sidebar;
