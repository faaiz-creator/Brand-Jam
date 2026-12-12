const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const FRONTEND_DIR = path.join(__dirname, "..", "frontend");

// In-memory viral flywheel counters (replace with DB/KV in production)
const stats = {
  plays: 0,
  fromShare: 0,
  waitlistClicks: 0,
  updatedAt: new Date().toISOString(),
};

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    return res.end();
  }

  if (urlPath === "/api/stats" && req.method === "GET") {
    return sendJson(res, 200, stats);
  }

  if (urlPath === "/api/track" && req.method === "POST") {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        const { event } = JSON.parse(body || "{}");
        if (event === "play") stats.plays += 1;
        else if (event === "from_share") stats.fromShare += 1;
        else if (event === "waitlist") stats.waitlistClicks += 1;
        stats.updatedAt = new Date().toISOString();
        return sendJson(res, 200, { ok: true, stats });
      } catch {
        return sendJson(res, 400, { ok: false, error: "Invalid JSON" });
      }
    });
    return;
  }

  const safePath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const filePath = path.join(FRONTEND_DIR, safePath);

  if (!filePath.startsWith(FRONTEND_DIR) || !fs.existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not Found");
  }

  const ext = path.extname(filePath);
  res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`Brand Jam server running at http://localhost:${PORT}`);
});
