# YT Downloader — Self-Hosted on Render

No API keys. No limits. 100% free. Powered by yt-dlp.

---

## 📁 Project Structure

```
ytdl-app/
├── server.js        ← Backend API
├── package.json     ← Node dependencies
├── render.yaml      ← Render config
├── build.sh         ← Install script
└── public/
    └── index.html   ← Frontend
```

---

## 🚀 Deploy to Render (Step by Step)

### Step 1 — Put files on GitHub
1. Go to https://github.com and sign in (or create a free account)
2. Click the **+** button → **New repository**
3. Name it `yt-downloader`, set it to **Public**, click **Create repository**
4. Upload ALL the files from this folder into the repo (drag & drop works)

### Step 2 — Connect to Render
1. Go to https://render.com and sign in with your GitHub account
2. Click **New** → **Web Service**
3. Select your `yt-downloader` repository
4. Render will auto-detect the `render.yaml` file

### Step 3 — Configure the service
Fill in these fields:
- **Name:** yt-downloader (or anything you like)
- **Build Command:** `npm install && curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o /usr/local/bin/yt-dlp && chmod a+rx /usr/local/bin/yt-dlp`
- **Start Command:** `node server.js`
- **Plan:** Free

Click **Create Web Service**

### Step 4 — Wait for deploy
- Render will build and deploy your app (takes ~2-3 minutes)
- You'll get a URL like: `https://yt-downloader-xxxx.onrender.com`
- Open that URL — your downloader is live! ✅

---

## ⚠️ Free Plan Notes
- The free plan **sleeps after 15 minutes of inactivity**
- First request after sleep takes ~30 seconds to wake up
- To avoid this, upgrade to Render's $7/month plan

---

## 🔧 Local Development
```bash
# Install dependencies
npm install

# Install yt-dlp (Mac/Linux)
curl -L https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -o /usr/local/bin/yt-dlp
chmod a+rx /usr/local/bin/yt-dlp

# Start server
npm start

# Open http://localhost:3000
```
