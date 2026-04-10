import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useEmotion } from '../context/EmotionContext';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const EMOTION_COLORS = {
  happy: '#10b981',
  sad: '#3b82f6',
  angry: '#ef4444',
  neutral: '#6b7280',
  fear: '#8b5cf6',
  surprise: '#f59e0b',
  disgust: '#84cc16'
};

const EMOTIONS_LIST = ['happy', 'sad', 'angry', 'neutral', 'fear', 'surprise', 'disgust'];

const AnalyticsDashboard = () => {
  const { emotions, fusion, history, updateFusion } = useEmotion();
  
  // Call fusion API whenever any modality updates significantly
  // For MVP we just ping it periodically to fuse current state
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await axios.post('http://localhost:8000/predict/fusion', {
          face: emotions.face,
          audio: emotions.audio,
          text: emotions.text
        });
        updateFusion(res.data);
      } catch (err) {
        console.error("Fusion error", err);
      }
    }, 1000); // 1Hz fusion
    
    return () => clearInterval(interval);
  }, [emotions, updateFusion]);

  const barData = EMOTIONS_LIST.map(e => ({ name: e, val: fusion.breakdown[e] || 0 }));
  const CurrentEmotionColor = EMOTION_COLORS[fusion.emotion] || EMOTION_COLORS.neutral;

  return (
    <div className="glass-panel p-6 flex flex-col xl:col-span-2 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Final Emotion State</h2>
          <p className="text-gray-400">Comprehensive Sentiment Synthesis</p>
        </div>
        
        <div className="text-right">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={fusion.emotion}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="text-6xl font-black capitalize"
              style={{ color: CurrentEmotionColor, textShadow: `0 0 20px ${CurrentEmotionColor}66` }}
            >
              {fusion.emotion}
            </motion.div>
          </AnimatePresence>
          <p className="text-gray-400 font-mono mt-2">CONFIDENCE: {(fusion.confidence * 100).toFixed(1)}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
        
        <div className="flex flex-col">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Probability Breakdown</h3>
          <div className="flex-1 h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                <XAxis type="number" domain={[0, 1]} hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12, textTransform: 'uppercase'}} width={80} />
                <Tooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{backgroundColor: '#151b2b', borderColor: '#ffffff22'}} />
                <Bar dataKey="val" radius={[0, 4, 4, 0]} barSize={16}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={EMOTION_COLORS[entry.name]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">Emotion Timeline</h3>
          <div className="flex-1 h-48 w-full border border-white/5 rounded-xl bg-black/20 p-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history}>
                <XAxis dataKey="time" hide />
                <YAxis hide domain={[0, 1]} />
                <Tooltip contentStyle={{backgroundColor: '#151b2b', borderColor: '#ffffff22', borderRadius: '8px'}} />
                {EMOTIONS_LIST.map(emotion => (
                  <Line 
                    key={emotion}
                    type="monotone" 
                    dataKey={emotion} 
                    stroke={EMOTION_COLORS[emotion]} 
                    strokeWidth={fusion.emotion === emotion ? 3 : 1} 
                    dot={false}
                    opacity={fusion.emotion === emotion ? 1 : 0.3}
                    isAnimationActive={false}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
