import React from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <div className="app-container" style={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <div style={{ flexGrow: 1, background: "#f7f9fc" }}>
        <Topbar />
        <Dashboard />
      </div>
    </div>
  );
}

export default App;
