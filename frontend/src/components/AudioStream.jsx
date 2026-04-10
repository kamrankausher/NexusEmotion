import React, { useRef, useEffect, useState } from 'react';
import { useEmotion } from '../context/EmotionContext';
import { Mic, MicOff } from 'lucide-react';

const AudioStream = () => {
  const { updateModality } = useEmotion();
  const [isRecording, setIsRecording] = useState(false);
  const [ws, setWs] = useState(null);
  
  // Audio state refs
  const audioCtxRef = useRef(null);
  const sourceRef = useRef(null);
  const processorRef = useRef(null);
  const streamRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    const startRecording = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        
        socketRef.current = new WebSocket('ws://localhost:8000/ws/audio');
        socketRef.current.onopen = () => console.log('Audio WS Connected');
        socketRef.current.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            updateModality('audio', data);
          } catch(e) {}
        };
        setWs(socketRef.current);

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const audioCtx = new AudioContext({ sampleRate: 16000 });
        audioCtxRef.current = audioCtx;
        
        const source = audioCtx.createMediaStreamSource(stream);
        sourceRef.current = source;
        
        // 16384 frames ~ 1 second of audio at 16000 Hz.
        const processor = audioCtx.createScriptProcessor(16384, 1, 1);
        processorRef.current = processor;
        
        processor.onaudioprocess = (e) => {
          if (socketRef.current?.readyState === WebSocket.OPEN) {
            const floatData = e.inputBuffer.getChannelData(0);
            // Send the raw PCM float32 array buffer
            socketRef.current.send(floatData.buffer);
          }
        };
        
        source.connect(processor);
        processor.connect(audioCtx.destination);
      } catch (err) {
        console.error("Error accessing mic:", err);
      }
    };

    const stopRecording = () => {
      if (processorRef.current) processorRef.current.disconnect();
      if (sourceRef.current) sourceRef.current.disconnect();
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
      if (socketRef.current) socketRef.current.close();
    };

    if (isRecording) {
      startRecording();
    } else {
      stopRecording();
    }

    return stopRecording;
  }, [isRecording, updateModality]);

  return (
    <div className="glass-panel p-4 flex flex-col items-center">
      <div className="flex w-full justify-between items-center mb-4">
        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Vocal Emotion</h2>
        <button 
          onClick={() => setIsRecording(!isRecording)}
          className={`p-2 rounded-full transition-all ${isRecording ? 'bg-accent/20 text-accent hover:bg-accent/30' : 'bg-primary/20 text-primary hover:bg-primary/30'}`}
        >
          {isRecording ? <Mic size={20} /> : <MicOff size={20} />}
        </button>
      </div>
      
      <div className="relative w-full h-32 rounded-xl overflow-hidden bg-black/50 border border-white/5 flex items-center justify-center">
        {isRecording ? (
          <div className="flex items-center gap-1 h-12">
            {[...Array(12)].map((_, i) => (
              <div 
                key={i} 
                className="w-2 bg-primary rounded-full animate-pulse" 
                style={{ 
                  height: `${Math.max(20, Math.random() * 100)}%`,
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: '0.6s'
                }}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-500 font-medium">Mic Disabled</p>
        )}
      </div>
    </div>
  );
};

export default AudioStream;
