import asyncio
import json
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import time

# Placeholder for upcoming models
from app.models.face_model import FaceModel
from app.models.audio_model import AudioModel
from app.models.text_model import TextModel
from app.core.fusion import late_fusion

app = FastAPI(title="NexusEmotion Multi-Modal Emotion Recognition API")

# Configure CORS for frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize models (singleton)
face_model = FaceModel()
audio_model = AudioModel()
text_model = TextModel()

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "NexusEmotion API is running."}

@app.post("/predict/text")
async def predict_text(payload: dict):
    text = payload.get("text", "")
    if not text:
        return {"error": "No text provided"}
    
    st = time.time()
    emotion, confidence = text_model.predict(text)
    latency = time.time() - st
    
    return {
        "modality": "text",
        "emotion": emotion,
        "confidence": confidence,
        "latency_ms": round(latency * 1000, 2)
    }

# WebSockets for real-time streaming
@app.websocket("/ws/face")
async def websocket_face(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Receive base64 image or bytes
            data = await websocket.receive_text()
            
            st = time.time()
            emotion, confidence = face_model.predict_base64(data)
            latency = time.time() - st
            
            await websocket.send_json({
                "modality": "face",
                "emotion": emotion,
                "confidence": confidence,
                "latency_ms": round(latency * 1000, 2)
            })
    except WebSocketDisconnect:
        print("Face WebSocket disconnected")

@app.websocket("/ws/audio")
async def websocket_audio(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # Receive audio chunk as bytes or base64 
            # (In production, you'd buffer it until you have ~1 sec of audio)
            # For this MVP we will accept byte frames
            data = await websocket.receive_bytes()
            
            st = time.time()
            # Feed audio bytes to model
            emotion, confidence = audio_model.predict_audio_chunk(data)
            latency = time.time() - st
            
            await websocket.send_json({
                "modality": "audio",
                "emotion": emotion,
                "confidence": confidence,
                "latency_ms": round(latency * 1000, 2)
            })
            
    except WebSocketDisconnect:
        print("Audio WebSocket disconnected")

@app.post("/predict/fusion")
async def predict_fusion(payload: dict):
    """
    Accepts individual modality emotions and confidence scores, returns fused emotion.
    """
    face_res = payload.get("face") # {emotion: "happy", confidence: 0.9}
    audio_res = payload.get("audio")
    text_res = payload.get("text")
    
    if not face_res and not audio_res and not text_res:
         return {"error": "No modal data provided"}
         
    final_emotion, final_conf, chart_data = late_fusion(face_res, audio_res, text_res)
    
    return {
        "emotion": final_emotion,
        "confidence": final_conf,
        "chart_data": chart_data
    }
