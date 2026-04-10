@echo off
echo ===================================================
echo     NexusEmotion - Multi-Modal Emotion Recognition    
echo ===================================================
echo.
echo Starting Backend Server...
cd backend
if not exist "venv\Scripts\activate.bat" (
    echo [INFO] Creating Python Virtual Environment...
    python -m venv venv
    call venv\Scripts\activate.bat
    echo [INFO] Installing required Python libraries...
    pip install -r requirements.txt
    echo [INFO] Downloading pre-trained AI Models (runs once)...
    python scripts\download_models.py
) else (
    call venv\Scripts\activate.bat
)

start "NexusEmotion Backend" cmd /k "call venv\Scripts\activate.bat && python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"
echo [OK] Backend Started on Port 8000!

echo.
echo Starting Frontend Server...
cd ..\frontend
if not exist "node_modules\" (
    echo [INFO] Installing NPM dependencies...
    npm install
)

start "NexusEmotion Frontend" cmd /k "npm run dev"
echo [OK] Frontend Started! 
echo.
echo ===================================================
echo  READY! Please open http://localhost:5173
echo ===================================================
pause
