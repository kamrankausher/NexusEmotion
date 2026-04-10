# 📖 NexusEmotion — Complete Setup Guide

> **Run this project on ANY Windows/Mac/Linux system using VS Code in under 10 minutes.**
> No API keys. No paid services. No GPU required.

---

## 📋 Prerequisites (Install These First)

Before cloning or running the project, make sure your system has the following installed.

### 1. Python (v3.10 or higher)

| OS | How to Install |
|---|---|
| **Windows** | Download from [python.org/downloads](https://www.python.org/downloads/). During install, **✅ check "Add Python to PATH"**. |
| **Mac** | `brew install python` (requires [Homebrew](https://brew.sh)) |
| **Linux** | `sudo apt update && sudo apt install python3 python3-venv python3-pip` |

**Verify:** Open a terminal and run:
```bash
python --version
# Expected: Python 3.10.x or higher
```

> [!IMPORTANT]
> On Mac/Linux, you may need to use `python3` instead of `python` everywhere below.

---

### 2. Node.js (v18 or higher) & npm

| OS | How to Install |
|---|---|
| **Windows / Mac** | Download the LTS installer from [nodejs.org](https://nodejs.org/) |
| **Linux** | `sudo apt install nodejs npm` or use [nvm](https://github.com/nvm-sh/nvm) |

**Verify:**
```bash
node --version
# Expected: v18.x.x or higher

npm --version
# Expected: 9.x.x or higher
```

---

### 3. Git

| OS | How to Install |
|---|---|
| **Windows** | Download from [git-scm.com](https://git-scm.com/download/win) |
| **Mac** | `brew install git` or it comes pre-installed on most Macs |
| **Linux** | `sudo apt install git` |

**Verify:**
```bash
git --version
```

---

### 4. VS Code (Recommended Editor)

Download from [code.visualstudio.com](https://code.visualstudio.com/).

**Recommended VS Code Extensions** (install from the Extensions tab):
- **Python** (by Microsoft) — Python language support
- **Pylance** — Python IntelliSense
- **ES7+ React** — React snippets
- **Tailwind CSS IntelliSense** — Tailwind autocomplete
- **Thunder Client** (optional) — API testing inside VS Code

---

## 🚀 Step-by-Step Setup in VS Code

### Step 1 — Clone or Copy the Project

**Option A: Clone from GitHub**
```bash
git clone https://github.com/YOUR_USERNAME/NexusEmotion.git
```

**Option B: Copy the folder**
Simply copy the entire `NexusEmotion` folder to your desired location.

---

### Step 2 — Open in VS Code

1. Open VS Code.
2. Go to **File → Open Folder**.
3. Select the `NexusEmotion` root folder.
4. You should see this structure in the Explorer sidebar:

```
NexusEmotion/
├── backend/
│   ├── app/
│   │   ├── core/         # Fusion engine
│   │   ├── models/       # AI model wrappers (face, audio, text)
│   │   ├── routes/       # API route handlers
│   │   ├── schemas/      # Pydantic data models
│   │   ├── services/     # Business logic
│   │   ├── utils/        # Helpers
│   │   └── main.py       # FastAPI entry point
│   ├── ml_models/        # Downloaded AI weights (auto-populated)
│   ├── scripts/          # Model downloaders & test scripts
│   └── requirements.txt  # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/   # React UI components
│   │   ├── context/      # React Context (state management)
│   │   ├── App.jsx       # Main React App
│   │   └── main.jsx      # React entry point
│   ├── package.json      # Node.js dependencies
│   └── index.html        # HTML shell
├── START_PROJECT.bat      # One-click launcher (Windows)
├── SETUP_GUIDE.md         # ← You are here
└── README.md              # Project overview
```

---

### Step 3 — Setup the Backend (Python / FastAPI)

Open VS Code's integrated terminal: **Terminal → New Terminal** (or press `` Ctrl+` ``).

#### 3a. Navigate to the backend folder
```bash
cd backend
```

#### 3b. Create a Python Virtual Environment
```bash
# Windows
python -m venv venv

# Mac / Linux
python3 -m venv venv
```

#### 3c. Activate the Virtual Environment

```bash
# Windows (PowerShell)
.\venv\Scripts\Activate.ps1

# Windows (Command Prompt)
venv\Scripts\activate.bat

# Mac / Linux
source venv/bin/activate
```

> [!TIP]
> You'll know it's active when your terminal prompt starts with `(venv)`.

> [!WARNING]
> **Windows PowerShell users**: If you get a "running scripts is disabled" error, run this command first:
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```

#### 3d. Install Python Dependencies
```bash
pip install -r requirements.txt
```

> This installs FastAPI, PyTorch, OpenCV, Transformers, Librosa, ONNX Runtime, etc.
> ⏱️ **First-time install takes 3–8 minutes** depending on your internet speed.

#### 3e. Download the Pre-trained AI Models
```bash
python scripts/download_models.py
```

This downloads:
- **Haar Cascade** (face detection XML — ~1 MB)
- **FERPlus-8 ONNX** (facial emotion classifier — ~35 MB)
- The **Text Model** (`distilroberta`) auto-downloads on first server boot (~250 MB, cached after that)

#### 3f. Start the Backend Server
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Expected output:**
```
INFO:   Uvicorn running on http://0.0.0.0:8000
INFO:   Application startup complete.
```

> [!NOTE]
> The first boot takes 15–30 seconds while it downloads and loads the text model into memory.

✅ **Backend is running!** You can verify by visiting [http://localhost:8000/docs](http://localhost:8000/docs) in your browser to see the Swagger API docs.

**Keep this terminal open and running!**

---

### Step 4 — Setup the Frontend (React / Vite)

Open a **second terminal** in VS Code: **Terminal → New Terminal** (or click the `+` icon).

#### 4a. Navigate to the frontend folder
```bash
cd frontend
```

#### 4b. Install Node.js Dependencies
```bash
npm install
```

> ⏱️ Takes 1–3 minutes on first run.

#### 4c. Start the Frontend Dev Server
```bash
npm run dev
```

**Expected output:**
```
VITE v8.x.x  ready in 350 ms

  ➜  Local:   http://localhost:5173/
```

✅ **Frontend is running!**

---

### Step 5 — Open the Dashboard

1. Open your browser (Chrome or Edge recommended).
2. Navigate to: **[http://localhost:5173](http://localhost:5173)**
3. You should see the premium NexusEmotion glassmorphic dashboard! 🎉

---

## 🎮 How to Use the Dashboard

| Feature | How to Use |
|---|---|
| **Face Detection** | Click the **Camera toggle** button. Allow browser camera permissions. Your face will be analyzed in real-time via WebSocket. |
| **Voice Detection** | Click the **Microphone toggle** button. Allow browser mic permissions. Speak naturally — audio is streamed and analyzed every ~1 second. |
| **Text Detection** | Type any sentence (e.g. *"I am so happy today!"*) into the chat box and press Enter/Send. |
| **Fusion Result** | The central dashboard area shows the **fused emotion** — a weighted combination of all three modalities. |
| **Timeline Chart** | The bottom chart shows emotion changes over time as a real-time line graph. |

---

## ⚠️ Troubleshooting

### Problem: `python` command not found
**Fix:** Use `python3` instead, or re-install Python and check **"Add to PATH"** during setup.

### Problem: `npm` command not found
**Fix:** Install Node.js from [nodejs.org](https://nodejs.org/). Restart VS Code after installing.

### Problem: PowerShell says "running scripts is disabled"
**Fix:** Run this once:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Problem: Port 8000 or 5173 already in use
**Fix:** Kill the existing process:
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID_NUMBER> /F

# Mac/Linux
lsof -i :8000
kill -9 <PID>
```

### Problem: Camera/Microphone not working
**Fix:**
- Make sure you're accessing via `http://localhost:5173` (not an IP address — browsers block media APIs on non-HTTPS origins except localhost).
- Check browser permissions: click the lock/camera icon in the address bar.
- Try a different browser (Chrome works best).

### Problem: Models not downloading
**Fix:** Check your internet connection. The model files are downloaded from GitHub and HuggingFace. If behind a corporate firewall/proxy, you may need to configure proxy settings.

### Problem: `torch` installation fails
**Fix:** On older systems, install the CPU-only version explicitly:
```bash
pip install torch --index-url https://download.pytorch.org/whl/cpu
```
Then re-run `pip install -r requirements.txt`.

---

## 🏗️ Project Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                    BROWSER (React)                       │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  Webcam   │  │   Mic    │  │  Text    │             │
│  │ Component │  │Component │  │ ChatBox  │             │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘             │
│       │ Base64       │ PCM         │ JSON               │
│       │ WebSocket    │ WebSocket   │ REST POST          │
└───────┼──────────────┼─────────────┼────────────────────┘
        │              │             │
        ▼              ▼             ▼
┌─────────────────────────────────────────────────────────┐
│                  FastAPI BACKEND (:8000)                 │
│                                                         │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  Face     │  │  Audio   │  │  Text    │             │
│  │  Model    │  │  Model   │  │  Model   │             │
│  │ (ONNX)   │  │ (PyTorch)│  │(HuggingF)│             │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘             │
│       │              │             │                    │
│       └──────────────┼─────────────┘                    │
│                      ▼                                  │
│              ┌──────────────┐                           │
│              │ Late Fusion  │                           │
│              │   Engine     │                           │
│              └──────┬───────┘                           │
│                     │                                   │
│                     ▼                                   │
│              Final Emotion + Confidence                 │
└─────────────────────────────────────────────────────────┘
```

---

## 📌 Quick Reference Commands

| Action | Command | Directory |
|---|---|---|
| Start Backend | `uvicorn app.main:app --reload --host 0.0.0.0 --port 8000` | `backend/` |
| Start Frontend | `npm run dev` | `frontend/` |
| Install Python deps | `pip install -r requirements.txt` | `backend/` |
| Install Node deps | `npm install` | `frontend/` |
| Download AI models | `python scripts/download_models.py` | `backend/` |
| Run system tests | `python scripts/test_system.py` | `backend/` |
| Build for production | `npm run build` | `frontend/` |
| View API docs | Open [http://localhost:8000/docs](http://localhost:8000/docs) | Browser |
| View Dashboard | Open [http://localhost:5173](http://localhost:5173) | Browser |

---

## 🔐 Security & Privacy Notes

- **Zero API Keys Required** — Everything runs locally.
- **No data leaves your machine** — All inference happens on-device.
- **No GPU needed** — Optimized for CPU using ONNX and distilled models.
- **No paid services** — 100% open-source stack.

---

*Built with ❤️ using FastAPI, React, PyTorch, ONNX, and Hugging Face Transformers.*
