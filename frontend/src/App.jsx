import React from 'react';
import VideoStream from './components/VideoStream';
import AudioStream from './components/AudioStream';
import ChatBox from './components/ChatBox';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import { EmotionProvider } from './context/EmotionContext';
import { BrainCircuit } from 'lucide-react';

function App() {
  return (
    <EmotionProvider>
      <div className="min-h-screen bg-background relative overflow-hidden text-gray-100 flex flex-col">
        {/* Background glow effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

        {/* Header */}
        <header className="w-full p-6 flex items-center gap-3 border-b border-white/5 bg-black/20 backdrop-blur-sm z-10">
          <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg">
            <BrainCircuit size={28} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight">Nexus<span className="text-primary">Emotion</span></h1>
            <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">Affective Intelligence Platform</p>
          </div>
        </header>

        {/* Dashboard Grid */}
        <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 z-10">
          
          {/* Top span: Analytics Dashboard */}
          <AnalyticsDashboard />

          {/* Modalities */}
          <div className="flex flex-col gap-6 xl:col-span-1">
            <VideoStream />
            <AudioStream />
            <ChatBox />
          </div>

        </main>
      </div>
    </EmotionProvider>
  );
}

export default App;
