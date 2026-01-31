import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Upload() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  const uploadFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/upload/",
        formData
      );

      navigate("/results", { state: res.data });
    } catch (err) {
      alert("Upload failed");
    }

    setLoading(false);
  };

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        WEB APPLICATION
      </div>

      {/* MAIN CARD */}
      <div style={styles.card}>
        <h1 style={styles.title}>⚗ Chemical Equipment Visualizer</h1>

        <p style={styles.subtitle}>
          Upload a CSV to analyze equipment performance
        </p>

        <label style={styles.uploadBtn}>
          📁 Choose CSV
          <input type="file" accept=".csv" onChange={uploadFile} hidden />
        </label>

        {fileName && <p>Selected: {fileName}</p>}
        {loading && <p>Analyzing Data...</p>}

        {/* ✅ CHECK HISTORY BUTTON (UPDATED) */}
        <button
          style={styles.historyBtn}
          onClick={() => navigate("/history")}
        >
          📜 Check Upload History
        </button>
      </div>

      {/* FOOTER */}
      <div style={styles.footer}>
        Developed by Thurupu Tharun
      </div>

    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    background: "linear-gradient(135deg, #1d2671, #c33764)",
    color: "white"
  },

  header: {
    marginTop: "20px",
    fontSize: "22px",
    fontWeight: "bold",
    letterSpacing: "2px"
  },

  card: {
    background: "rgba(255,255,255,0.15)",
    padding: "40px",
    borderRadius: "15px",
    backdropFilter: "blur(12px)",
    textAlign: "center",
    width: "420px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)"
  },

  title: { fontSize: "28px" },

  subtitle: {
    marginBottom: "20px",
    opacity: 0.9
  },

  uploadBtn: {
    background: "#00c6ff",
    padding: "14px 28px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    display: "inline-block"
  },

  historyBtn: {
    marginTop: "20px",
    background: "#6c757d",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    color: "white",
    fontSize: "14px"
  },

  footer: {
    marginBottom: "15px",
    fontSize: "14px",
    opacity: 0.85
  }
};

export default Upload;
