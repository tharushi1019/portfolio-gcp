import express from "express";
import path from "path";
import { fileURLToPath } from "url";

// Required to get __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

// 1️⃣ Serve static files from dist
app.use(express.static(path.join(__dirname, "dist")));

// 2️⃣ SPA fallback: send index.html for all other routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
