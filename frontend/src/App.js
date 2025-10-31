import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleAction = async (action) => {
    const confirmAction = window.confirm(`Are you sure you want to ${action} your PC?`);
    if (!confirmAction) return;

    setLoading(true);
    setMessage("");

    try {
      const res = await axios.post(`http://localhost:5000/${action}`);
      setMessage(res.data.message);
    } catch (err) {
      setMessage("❌ Error: Unable to complete the action. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  // ⏳ Automatically clear message after 5 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div className="container">
      <h1 className="title">🖥️ PC Control Panel</h1>

      <div className="buttons">
        <button
          className="shutdown"
          onClick={() => handleAction("shutdown")}
          disabled={loading}
        >
          🔘 Shut Down
        </button>

        <button
          className="restart"
          onClick={() => handleAction("restart")}
          disabled={loading}
        >
          🔁 Restart
        </button>
      </div>

      {loading && <p className="loading">⏳ Please wait...</p>}
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default App;