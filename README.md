# NexusEmotion: Multi-Modal Emotion Recognition System

NexusEmotion is an industry-grade, end-to-end Multi-Modal Emotion Recognition System built for Human-Computer Interaction (HCI). It fuses real-time predictions from Facial Expressions (Video), Vocal Tone (Audio), and Chat (Text) to produce a highly accurate, unified emotional state...

## 🚀 Features

- **Triple Modality**: Simultaneously analyzes Face, Voice, and Text.
- **Low Latency**: Uses WebSockets for real-time video/audio streaming inference (<200ms).
- **Lightweight & Free**: Runs 100% on free, CPU-optimized models (ONNX, Custom CNNs, Distilled Transformers) without requiring paid APIs or heavy GPUs.
- **Modern Dashboard**: Built with React, Vite, Tailwind CSS, Recharts, and Framer Motion.
- **Responsive & Safe**: Falls back gracefully if camera or mic are unavailable.

## 🛠️ Architecture

### Backend (FastAPI)
- **Face Model**: OpenCV Haar Cascades + ONNX FER-Plus-8 (Lightweight).
- **Audio Model**: Librosa MFCC extraction + PyTorch Custom CNN.
- **Text Model**: Hugging Face `transformers` pipeline (`j-hartmann/emotion-english-distilroberta-base`).
- **Late Fusion Core**: Configurable weighted aggregation algorithm.

### Frontend (React)
- **Visuals**: Premium Glassmorphic UI using Tailwind CSS.
- **Charts**: Real-time D3 charts via Recharts.
- **Animations**: Seamless pop-layouts with Framer Motion.

## 🔒 Privacy First & API-Free

**NO API KEYS ARE REQUIRED TO RUN THIS PROJECT.**

NexusEmotion is intentionally designed with total privacy and hardware efficiency in mind.
- **100% Local Inference**: All AI models (Haar Cascades, CNNs, Distilled Transformers) run directly on your own machine.
- **Zero Cloud Apis**: We do not send your video or audio to OpenAI, Google, AWS, or any external third parties for analysis.
- **No Paid Subscriptions**: Because all dependencies are Open Source and run locally, hosting and executing this is completely free forever.

## 🏁 Quick Setup

### The Easiest Way (Windows)
Simply double-click the `START_PROJECT.bat` file in the root directory!
It will automatically:
1. Create a Python Virtual Environment.
2. Install all frontend and backend dependencies.
3. Download the open-source emotion models securely from HuggingFace.
4. Launch the `FastAPI` and `Vite` development servers simultaneously in separate windows. 

*(If you are on a Mac/Linux machine or prefer the manual route, follow the steps below).*

### 1. Backend Setup (Manual)

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt

# Download required lightweight pre-trained models
python scripts/download_models.py

# Run the API Server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 2. Frontend Setup (Manual)

```bash
cd frontend
npm install
npm run dev
```

Navigate to **`http://localhost:5173`** to view the dashboard!

## 📡 API Documentation

### POST `/predict/text`
Analyzes text sentiment.
**Body:** `{"text": "I am so happy today!"}`
**Response:** `{"modality": "text", "emotion": "happy", "confidence": 0.98, "latency_ms": 150}`

### WS `/ws/face`
Streams Base64 encoded JPEG strings to classify facial emotion via Face Model.
**Returns:** Streaming JSON payload with inferred emotion and confidence.

### WS `/ws/audio`
Streams raw audio byte chunks (WebM/WAV) to classify vocal tone.
**Returns:** Streaming JSON payload with inferred emotion and confidence.

### POST `/predict/fusion`
Fuses previously aggregated predictions into a final emotion.
**Body:** `{"face": {...}, "audio": {...}, "text": {...}}`
**Response:** `{"emotion": "happy", "confidence": 0.88, "chart_data": {...}}`

## 🚀 Deployment (Free Tier)

### Frontend (Vercel)
1. Push this repository to GitHub.
2. Sign in to Vercel and create a new project from your repository.
3. Select `frontend` as the Root Directory. Vercel will auto-detect Vite.
4. Deploy! It will be live instantly.

### Backend (Render)
1. In the Render Dashboard, create a new **Web Service**.
2. Connect your Github Repo.
3. Set Root Directory to `backend/`.
4. Environment: `Python 3`
5. Build Command: `pip install -r requirements.txt && python scripts/download_models.py`
6. Start Command: `uvicorn app.main:app --host 0.0.0.0 --port 10000`
7. Deploy! Update the Frontend's websockets/axios URLs to point to your new Render URL.

# Made by Kmaran Kausher