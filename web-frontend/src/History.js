import { useEffect, useState } from "react";
import axios from "axios";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/history/")
      .then(res => setHistory(res.data))
      .catch(() => alert("Failed to load history"));
  }, []);

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>📜 Upload History</h1>

      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>File Name</th>
              <th>Uploaded At</th>
              <th>Avg Flowrate</th>
              <th>Avg Pressure</th>
              <th>Avg Temp</th>
            </tr>
          </thead>
          <tbody>
            {history.map(item => (
              <tr key={item.id}>
                <td>{item.filename}</td>
                <td>{new Date(item.uploaded_at).toLocaleString()}</td>
                <td>{item.avg_flowrate?.toFixed(2)}</td>
                <td>{item.avg_pressure?.toFixed(2)}</td>
                <td>{item.avg_temperature?.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #1d2671, #c33764)",
    color: "white",
    padding: "40px"
  },
  title: {
    textAlign: "center",
    marginBottom: "30px"
  },
  card: {
    background: "rgba(255,255,255,0.15)",
    borderRadius: "12px",
    padding: "20px",
    backdropFilter: "blur(10px)"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    color: "white"
  }
};

export default History;
