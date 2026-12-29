
import { useEffect, useState } from "react";

function App() {
  const [backend, setBackend] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Backend request failed");
        }
        return response.json();
      })
      .then((data) => setBackend(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main style={{ padding: "40px", fontFamily: "Arial, sans-serif" }}>
      <h1>FreshRoute Quantum</h1>
      <p>Post-harvest loss reduction and agricultural logistics optimization.</p>

      <h2>Backend Connection</h2>

      {backend && (
        <div>
          <p>Status: {backend.status}</p>
          <p>Service: {backend.service}</p>
        </div>
      )}

      {error && <p>Connection error: {error}</p>}

      {!backend && !error && <p>Connecting to backend...</p>}
    </main>
  );
}

export default App;
