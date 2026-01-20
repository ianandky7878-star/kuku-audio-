
import React from 'react';

interface ProcessingViewProps {
  progress: number;
}

const ProcessingView: React.FC<ProcessingViewProps> = ({ progress }) => {
  const getStatusText = () => {
    if (progress < 30) return "Analyzing audio frequencies...";
    if (progress < 60) return "Reducing background noise & humming...";
    if (progress < 90) return "Enhancing vocal clarity...";
    return "Muxing final high-quality output...";
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-white/10">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="mb-8 flex justify-center">
        <div className="relative">
          <div className="w-24 h-24 rounded-full border-4 border-indigo-500/20 animate-pulse"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <i className="fas fa-wave-square text-4xl text-indigo-500 animate-bounce"></i>
          </div>
        </div>
      </div>

      <h2 className="text-3xl font-bold mb-4">Processing with Kuku AI</h2>
      <p className="text-indigo-400 font-medium mb-12 h-6">{getStatusText()}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
        {[
          { icon: 'fa-wind', label: 'Hum Removal' },
          { icon: 'fa-volume-up', label: 'Gain Normalizer' },
          { icon: 'fa-microphone', label: 'Vocal Clarity' },
          { icon: 'fa-bolt', label: 'Fast Process' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white/5 p-4 rounded-2xl flex flex-col items-center gap-2 border border-white/5">
            <i className={`fas ${item.icon} text-gray-400`}></i>
            <span className="text-xs text-gray-500 font-medium">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-12 text-sm text-gray-500">
        Please don't close this tab while we work our magic.
      </div>
    </div>
  );
};

export default ProcessingView;
