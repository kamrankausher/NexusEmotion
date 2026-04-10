import React, { useRef, useEffect, useState } from 'react';
import Webcam from 'react-webcam';
import { useEmotion } from '../context/EmotionContext';
import { Camera, CameraOff } from 'lucide-react';

const VideoStream = () => {
  const webcamRef = useRef(null);
  const { updateModality } = useEmotion();
  const [isStreaming, setIsStreaming] = useState(false);
  const [ws, setWs] = useState(null);

  useEffect(() => {
    let socket;
    if (isStreaming) {
      socket = new WebSocket('ws://localhost:8000/ws/face');
      
      socket.onopen = () => {
        console.log('Face WS Connected');
      };

      socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        updateModality('face', data);
      };

      setWs(socket);

      const interval = setInterval(() => {
        if (webcamRef.current && socket.readyState === WebSocket.OPEN) {
          const imageSrc = webcamRef.current.getScreenshot();
          if (imageSrc) {
            socket.send(imageSrc);
          }
        }
      }, 500); // 2 FPS to save resources, adjust to 100-200ms for faster real-time

      return () => {
        clearInterval(interval);
        socket.close();
      };
    } else {
      if (ws) ws.close();
    }
  }, [isStreaming, updateModality]);

  return (
    <div className="glass-panel p-4 flex flex-col items-center">
      <div className="flex w-full justify-between items-center mb-4">
        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Visual Emotion</h2>
        <button 
          onClick={() => setIsStreaming(!isStreaming)}
          className={`p-2 rounded-full transition-all ${isStreaming ? 'bg-accent/20 text-accent hover:bg-accent/30' : 'bg-primary/20 text-primary hover:bg-primary/30'}`}
        >
          {isStreaming ? <Camera size={20} /> : <CameraOff size={20} />}
        </button>
      </div>
      
      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-black/50 border border-white/5 flex items-center justify-center">
        {isStreaming ? (
          <Webcam
            ref={webcamRef}
            audio={false}
            screenshotFormat="image/jpeg"
            className="object-cover w-full h-full"
          />
        ) : (
          <p className="text-gray-500 font-medium">Camera Disabled</p>
        )}
        
        {/* Glow effect based on current emotion could go here */}
      </div>
    </div>
  );
};

export default VideoStream;
