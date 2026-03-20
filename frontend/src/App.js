import { useEffect, useState } from "react";

function App() {
  const [submissions, setSubmissions] = useState([]);
  const [flagged, setFlagged] = useState([]);

  // fetch submissions
  useEffect(() => {
    fetch("http://localhost:8000/submissions/")
      .then(res => res.json())
      .then(data => {
        console.log("Submissions:", data);
        setSubmissions(data.data);
      })
      .catch(err => console.error(err));
  }, []);

  // fetch plagiarism results
  useEffect(() => {
    fetch("http://localhost:8000/check/")
      .then(res => res.json())
      .then(data => {
        console.log("Flagged:", data);
        setFlagged(data.flagged);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={styles.container}>
      
      <h1 style={styles.title}>
         Plagiarism Detection Dashboard
      </h1>

      {/* Submissions Section */}
      <div style={styles.card}>
        <h2>📋 Submissions</h2>
        {submissions.length === 0 ? (
          <p>No submissions found</p>
        ) : (
          <ul style={styles.list}>
            {submissions.map((item, index) => (
              <li key={index} style={styles.listItem}>
                <strong>ID:</strong> {item[0]} |{" "}
                <strong>User:</strong> {item[1]} |{" "}
                <strong>Problem:</strong> {item[2]}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Flagged Section */}
      <div style={styles.card}>
        <h2>⚠️ Flagged Pairs</h2>

{flagged.map((item, index) => (
  <div key={index} style={{
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "20px",
    background: item.similarity > 0.8 ? "#ffe5e5" : "#f9f9f9"
  }}>
    
    <p style={{ fontWeight: "bold", color: "red" }}>
      {item.submission_1} ↔ {item.submission_2} | Similarity: {(item.similarity * 100).toFixed(0)}%
    </p>

    <div style={{ display: "flex", gap: "10px" }}>
      
      <pre style={{
        width: "50%",
        background: "#1e1e1e",
        color: "#00ffcc",
        padding: "10px",
        borderRadius: "8px",
        overflowX: "auto"
      }}>
        {item.code_1}
      </pre>

      <pre style={{
        width: "50%",
        background: "#1e1e1e",
        color: "#00ffcc",
        padding: "10px",
        borderRadius: "8px",
        overflowX: "auto"
      }}>
        {item.code_2}
      </pre>

    </div>
  </div>
))}
      </div>
    </div>
  );
}

// 🎨 Styles (clean UI)
const styles = {
  container: {
    maxWidth: "900px",
    margin: "auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f0f2f5",
    minHeight: "100vh"
  },
  title: {
    textAlign: "center",
    color: "#222",
    marginBottom: "30px"
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  list: {
    listStyle: "none",
    padding: 0
  },
  listItem: {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    background: "#f9f9f9"
  }
};

export default App;