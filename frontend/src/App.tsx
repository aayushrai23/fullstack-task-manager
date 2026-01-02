import { useEffect, useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL ||
  `http://${window.location.hostname}:5000`;

function App() {
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then(res => res.json())
      .then(data => setStatus(data.status))
      .catch(() => setStatus("API not reachable"));
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Task Manager</h1>
      <p>Backend status: {status}</p>
    </div>
  );
}

export default App;

