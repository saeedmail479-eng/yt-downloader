const express = require("express");
const { exec } = require("child_process");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Get video info + formats
app.get("/api/info", (req, res) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: "Missing url parameter" });
  }

  // Validate it's a YouTube URL
  const ytRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+/;
  if (!ytRegex.test(url)) {
    return res.status(400).json({ error: "Invalid YouTube URL" });
  }

  // Use yt-dlp to get video info as JSON
  const cmd = `yt-dlp --dump-json --no-playlist "${url.replace(/"/g, '')}"`;

  exec(cmd, { timeout: 30000 }, (error, stdout, stderr) => {
    if (error) {
      console.error("yt-dlp error:", stderr);
      return res.status(500).json({ error: "Failed to fetch video info. The video may be unavailable or age-restricted." });
    }

    try {
      const info = JSON.parse(stdout);

      // Build clean format list
      const formats = (info.formats || [])
        .filter(f => f.url && (f.vcodec !== "none" || f.acodec !== "none"))
        .map(f => ({
          format_id: f.format_id,
          ext: f.ext,
          quality: f.format_note || f.height ? `${f.height}p` : null,
          height: f.height || null,
          fps: f.fps || null,
          vcodec: f.vcodec,
          acodec: f.acodec,
          filesize: f.filesize || f.filesize_approx || null,
          url: f.url,
          isVideoOnly: f.vcodec !== "none" && f.acodec === "none",
          isAudioOnly: f.vcodec === "none" && f.acodec !== "none",
          isMuxed: f.vcodec !== "none" && f.acodec !== "none",
        }))
        .sort((a, b) => (b.height || 0) - (a.height || 0));

      res.json({
        id: info.id,
        title: info.title,
        duration: info.duration,
        thumbnail: info.thumbnail,
        uploader: info.uploader,
        view_count: info.view_count,
        formats,
      });
    } catch (parseErr) {
      console.error("Parse error:", parseErr);
      res.status(500).json({ error: "Failed to parse video info" });
    }
  });
});

app.listen(PORT, () => {
  console.log(`YT Downloader API running on port ${PORT}`);
});
