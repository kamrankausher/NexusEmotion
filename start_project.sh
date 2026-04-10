#!/bin/bash
echo "==================================================="
echo "    NexusEmotion - Multi-Modal Emotion Recognition     "
echo "==================================================="
echo ""

# Navigate to script directory
cd "$(dirname "$0")"

echo "Starting Backend Server..."
cd backend

if [ ! -d "venv" ]; then
    echo "[INFO] Creating Python Virtual Environment..."
    python3 -m venv venv
    source venv/bin/activate
    echo "[INFO] Installing required Python libraries..."
    pip install -r requirements.txt
    echo "[INFO] Downloading pre-trained AI Models (runs once)..."
    python scripts/download_models.py
else
    source venv/bin/activate
fi

echo "[OK] Starting Backend on Port 8000..."
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

echo ""
echo "Starting Frontend Server..."
cd ../frontend

if [ ! -d "node_modules" ]; then
    echo "[INFO] Installing NPM dependencies..."
    npm install
fi

echo "[OK] Starting Frontend..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "==================================================="
echo " READY! Open http://localhost:5173 in your browser"
echo "==================================================="
echo " Press Ctrl+C to stop both servers."
echo ""

# Trap Ctrl+C to kill both processes
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait
