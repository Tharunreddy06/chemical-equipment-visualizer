import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

function Results() {
  const location = useLocation();
  const navigate = useNavigate();

  const [data, setData] = useState(location.state || null);

  // Save to localStorage when data comes
  useEffect(() => {
    if (location.state) {
      localStorage.setItem("analysisData", JSON.stringify(location.state));
      setData(location.state);
    } else {
      const saved = localStorage.getItem("analysisData");
      if (saved) setData(JSON.parse(saved));
    }
  }, [location.state]);

  if (!data) {
    return (
      <div style={styles.error}>
        <h2>No data available</h2>
        <button onClick={() => navigate("/")}>Go Back</button>
      </div>
    );
  }

  const pieData = {
    labels: Object.keys(data.type_distribution),
    datasets: [
      {
        data: Object.values(data.type_distribution),
        backgroundColor: ["#4CAF50", "#FF6384", "#36A2EB", "#FFCE56"]
      }
    ]
  };

  const barData = {
    labels: ["Flowrate", "Pressure", "Temperature","Efficiency","Energy","Running Hours"],
    datasets: [
      {
        label: "Average Values",
        data: [
          data.avg_flowrate,
          data.avg_pressure,
          data.avg_temperature,
          data.avg_efficiency,
          data.avg_energy,
          data.avg_running_hours
        ],
        backgroundColor: "#4CAF50"
      }
    ]
  };

  return (
    <div style={styles.page}>
      <h1>📊 Equipment Analytics Dashboard</h1>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Total Equipment</h3>
          <p>{data.total_equipment}</p>
        </div>

        <div style={styles.card}>
          <h3>Avg Flowrate</h3>
          <p>{data.avg_flowrate}</p>
        </div>

        <div style={styles.card}>
          <h3>Avg Pressure</h3>
          <p>{data.avg_pressure.toFixed(2)}</p>
        </div>

        <div style={styles.card}>
          <h3>Avg Temperature</h3>
          <p>{data.avg_temperature}</p>
        </div>
      </div>

      <h2>🥧 Type Distribution</h2>
      <div style={styles.chart}>
        <Pie data={pieData} />
      </div>

      <h2>📈 Average Parameters</h2>
      <div style={styles.chart}>
        <Bar data={barData} />
      </div>

      <button style={styles.backBtn} onClick={() => navigate("/")}>
        Upload Another File
      </button>
    </div>
  );
}

const styles = {
  page: {
    padding: "40px",
    textAlign: "center",
    background: "#f4f6f9",
    minHeight: "100vh"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    margin: "30px 0"
  },
  card: {
    background: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.15)"
  },
  chart: {
    width: "450px",
    margin: "20px auto"
  },
  backBtn: {
    marginTop: "30px",
    padding: "12px 25px",
    borderRadius: "8px",
    border: "none",
    background: "#4CAF50",
    color: "white",
    fontSize: "16px",
    cursor: "pointer"
  },
  error: {
    textAlign: "center",
    padding: "50px"
  }
};

export default Results;
