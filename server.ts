import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/audio", express.static(path.join(process.cwd(), "dist", "audio")));

// --- LEADERBOARD DATA ---
const DATA_DIR = path.join(process.cwd(), '.local-data');
const DATA_FILE = path.join(DATA_DIR, 'leaderboard.json');

// Ensure data directory and file exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

function getLeaderboard() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function saveLeaderboard(data: any) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// --- API ROUTES ---
app.get("/api/leaderboard", (req, res) => {
  const data = getLeaderboard();
  res.json(data);
});

app.post("/api/leaderboard", (req, res) => {
  const { name, time, level, mode, category } = req.body;
  if (!name || !time || typeof level === 'undefined') {
    return res.status(400).json({ error: "Missing fields" });
  }

  const data = getLeaderboard();
  const newEntry: any = {
    id: Math.random().toString(36).substr(2, 9),
    name: name.toUpperCase(),
    time,
    level: level ?? 0,
    mode: mode || 'camera',
    date: Date.now()
  };
  if (category) newEntry.category = category;
  
  data.push(newEntry);
  saveLeaderboard(data);
  
  res.json(newEntry);
});

// --- VITE MIDDLEWARE ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
