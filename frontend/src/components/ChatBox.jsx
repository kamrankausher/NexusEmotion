import React, { useState } from 'react';
import axios from 'axios';
import { useEmotion } from '../context/EmotionContext';
import { Send } from 'lucide-react';

const ChatBox = () => {
  const { updateModality } = useEmotion();
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/predict/text', { text });
      updateModality('text', { emotion: res.data.emotion, confidence: res.data.confidence });
      setText('');
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="glass-panel p-4 flex flex-col items-center">
      <div className="flex w-full justify-between items-center mb-4">
        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Textual Emotion</h2>
      </div>
      
      <div className="relative w-full h-32 rounded-xl overflow-hidden bg-black/50 border border-white/5 flex flex-col justify-end p-2">
        {/* Placeholder for typical chat logs */}
        <div className="flex-1 w-full overflow-y-auto mb-2 text-sm text-gray-400 p-2">
          Express your feelings or have a standard interaction to analyze text sentiment instantly...
        </div>
        
        <div className="flex gap-2 w-full">
          <input 
            type="text" 
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary/50 text-white"
          />
          <button 
            onClick={handleSend}
            disabled={loading}
            className="bg-primary/20 text-primary hover:bg-primary/30 p-2 rounded-lg transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
