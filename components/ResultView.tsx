
import React from 'react';

interface ResultViewProps {
  videoUrl: string;
  originalName: string;
  onReset: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ videoUrl, originalName, onReset }) => {
  const baseName = originalName.replace(/\.[^/.]+$/, "");
  const downloadName = `${baseName}_Enhanced.mp4`;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
              <i className="fas fa-check text-green-500 text-sm"></i>
            </div>
            <h3 className="font-semibold text-gray-200">Video Processed (Original Duration)</h3>
          </div>
          <button 
            onClick={onReset}
            className="text-gray-400 hover:text-white transition text-sm flex items-center gap-2"
          >
            <i className="fas fa-redo"></i> Process Another
          </button>
        </div>

        <div className="aspect-video bg-black relative flex items-center justify-center">
          <video 
            src={videoUrl} 
            controls 
            className="w-full h-full max-h-[60vh]"
          ></video>
        </div>

        <div className="p-8 flex flex-col md:flex-row gap-6 items-center justify-between">
          <div className="text-left w-full">
            <h2 className="text-xl font-bold mb-1 truncate max-w-md">{downloadName}</h2>
            <div className="flex gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1 font-medium text-indigo-400"><i className="fas fa-history"></i> Original Duration Preserved</span>
              <span className="flex items-center gap-1"><i className="fas fa-file-video"></i> MP4 Format</span>
            </div>
          </div>

          <div className="flex gap-3 w-full md:w-auto">
            <a 
              href={videoUrl} 
              download={downloadName}
              className="flex-grow md:flex-grow-0 px-10 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-indigo-500/30"
            >
              <i className="fas fa-download"></i> Download MP4
            </a>
          </div>
        </div>
      </div>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex gap-4 items-start">
          <div className="bg-blue-500/20 p-3 rounded-xl"><i className="fas fa-shield-alt text-blue-400"></i></div>
          <div>
            <h4 className="font-semibold mb-1">Quality Lock</h4>
            <p className="text-sm text-gray-500">Video frames kept as-is with high-bitrate export.</p>
          </div>
        </div>
        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex gap-4 items-start">
          <div className="bg-purple-500/20 p-3 rounded-xl"><i className="fas fa-clock text-purple-400"></i></div>
          <div>
            <h4 className="font-semibold mb-1">Duration Match</h4>
            <p className="text-sm text-gray-500">Strict 1:1 processing. No speed-ups or cuts.</p>
          </div>
        </div>
        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 flex gap-4 items-start">
          <div className="bg-pink-500/20 p-3 rounded-xl"><i className="fas fa-wave-square text-pink-400"></i></div>
          <div>
            <h4 className="font-semibold mb-1">Pure Tone</h4>
            <p className="text-sm text-gray-500">Noise removed without changing voice pitch.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultView;
