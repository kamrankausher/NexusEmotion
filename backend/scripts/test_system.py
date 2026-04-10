import sys
import asyncio
import websockets
import json
import base64
import requests
import numpy as np
import time

API_URL = "http://localhost:8000"
WS_URL = "ws://localhost:8000"

def test_rest():
    print("Testing REST API /predict/text...")
    try:
        # Happy text
        resp = requests.post(f"{API_URL}/predict/text", json={"text": "I am so incredibly happy and successful today!"})
        data = resp.json()
        print("Text Response (Happy):", data["emotion"], "Conf:", data["confidence"])

        # Angry text
        resp2 = requests.post(f"{API_URL}/predict/text", json={"text": "I absolutely hate this, it is terrible and frustrating!"})
        data2 = resp2.json()
        print("Text Response (Angry):", data2["emotion"], "Conf:", data2["confidence"])
    except Exception as e:
        print("REST Test Failed:", e)

async def test_face_ws():
    print("Testing Face WebSocket...")
    try:
        async with websockets.connect(f"{WS_URL}/ws/face") as ws:
            # Send a fake image (e.g. 1x1 black pixel base64)
            fake_b64 = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA="
            await ws.send(fake_b64)
            res = await ws.recv()
            print("Face WS Response:", json.loads(res))
    except Exception as e:
        print("Face WS Test Failed:", e)

async def test_audio_ws():
    print("Testing Audio WebSocket...")
    try:
        async with websockets.connect(f"{WS_URL}/ws/audio") as ws:
            # Send a fake float32 PCM array (16000 samples = 1 sec of noise)
            fake_pcm = np.random.randn(16000).astype(np.float32).tobytes()
            await ws.send(fake_pcm)
            res = await ws.recv()
            print("Audio WS Response:", json.loads(res))
    except Exception as e:
        print("Audio WS Test Failed:", e)

def test_fusion():
    print("Testing Late Fusion...")
    try:
        payload = {
            "face": {"emotion": "happy", "confidence": 0.9},
            "audio": {"emotion": "neutral", "confidence": 0.5},
            "text": {"emotion": "happy", "confidence": 0.8}
        }
        resp = requests.post(f"{API_URL}/predict/fusion", json=payload)
        data = resp.json()
        print("Fusion Response:", data["emotion"], "Conf:", data["confidence"])
    except Exception as e:
        print("Fusion Test Failed:", e)

def main():
    print("--- EMOTICORE SYSTEM TEST ---")
    test_rest()
    asyncio.run(test_face_ws())
    asyncio.run(test_audio_ws())
    test_fusion()

if __name__ == "__main__":
    main()
