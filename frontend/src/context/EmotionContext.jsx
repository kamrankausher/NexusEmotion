import React, { createContext, useContext, useState, useCallback } from 'react';

const EmotionContext = createContext();

export const useEmotion = () => useContext(EmotionContext);

export const EmotionProvider = ({ children }) => {
  const [emotions, setEmotions] = useState({
    face: { emotion: 'neutral', confidence: 0.0 },
    audio: { emotion: 'neutral', confidence: 0.0 },
    text: { emotion: 'neutral', confidence: 0.0 },
  });

  const [fusion, setFusion] = useState({
    emotion: 'neutral',
    confidence: 0.0,
    breakdown: {},
  });

  // History for charts
  const [history, setHistory] = useState([]);

  const updateModality = useCallback((modality, data) => {
    setEmotions((prev) => ({
      ...prev,
      [modality]: { emotion: data.emotion, confidence: data.confidence }
    }));
  }, []);

  const updateFusion = useCallback((data) => {
    setFusion({
      emotion: data.emotion,
      confidence: data.confidence,
      breakdown: data.chart_data
    });

    setHistory((prev) => {
      const newEntry = { time: new Date().toLocaleTimeString(), ...data.chart_data };
      const newHistory = [...prev, newEntry];
      if (newHistory.length > 20) newHistory.shift(); // Keep last 20 ticks
      return newHistory;
    });
  }, []);

  return (
    <EmotionContext.Provider value={{ emotions, fusion, history, updateModality, updateFusion }}>
      {children}
    </EmotionContext.Provider>
  );
};
