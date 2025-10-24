import React from "react";
import { Line, Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";
import ChartCard from "../components/ChartCard";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, BarElement, ArcElement, Tooltip, Legend);

const Dashboard = () => {
  // Dummy data
  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "CPU Usage (%)",
      data: [40, 50, 45, 60, 70, 55],
      borderColor: "#1976D2",
      fill: false,
      tension: 0.3
    }]
  };

  const barData = {
    labels: ["Region A", "Region B", "Region C"],
    datasets: [{
      label: "Storage (TB)",
      data: [120, 150, 90],
      backgroundColor: ["#42A5F5", "#66BB6A", "#FFA726"]
    }]
  };

  const pieData = {
    labels: ["East", "West", "North", "South"],
    datasets: [{
      data: [25, 35, 20, 20],
      backgroundColor: ["#42A5F5", "#66BB6A", "#FFA726", "#AB47BC"]
    }]
  };

  return (
    <div style={{ padding: "20px", display: "flex", flexWrap: "wrap" }}>
      <ChartCard title="CPU Usage Trends">
        <Line data={lineData} />
      </ChartCard>
      <ChartCard title="Storage Consumption">
        <Bar data={barData} />
      </ChartCard>
      <ChartCard title="Region-wise Demand">
        <Pie data={pieData} />
      </ChartCard>
    </div>
  );
};

export default Dashboard;
