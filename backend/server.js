const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");

const app = express();
app.use(cors());
app.use(express.json());

// 🔘 Shut down PC
app.post("/shutdown", (req, res) => {
  exec("shutdown /s /t 0", (error) => {
    if (error) return res.status(500).json({ message: "❌ Failed to shut down PC." });
    res.json({ message: "💻 Shutting down your PC..." });
  });
});

// 🔁 Restart PC
app.post("/restart", (req, res) => {
  exec("shutdown /r /t 0", (error) => {
    if (error) return res.status(500).json({ message: "❌ Failed to restart PC." });
    res.json({ message: "🔁 Restarting your PC..." });
  });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
