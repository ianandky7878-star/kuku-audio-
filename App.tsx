
import React, { useState } from 'react';
import Header from './components/Header';
import Uploader from './components/Uploader';
import ProcessingView from './components/ProcessingView';
import ResultView from './components/ResultView';
import { processAudio } from './services/audioProcessor';
import { playCompletionSound } from './services/geminiService';

enum AppState {
  IDLE,
  PROCESSING,
  DONE,
  ERROR
}

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [file, setFile] = useState<File | null>(null);
  const [enhancedVideoUrl, setEnhancedVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const handleFileUpload = async (uploadedFile: File) => {
    setFile(uploadedFile);
    setState(AppState.PROCESSING);
    setProgress(5);

    try {
      // Process audio and mux with original video tracks
      const processedVideoBlob = await processAudio(uploadedFile, (p) => setProgress(p));
      
      const videoUrl = URL.createObjectURL(processedVideoBlob);
      setEnhancedVideoUrl(videoUrl);
      
      // Play completion sound via Gemini TTS
      await playCompletionSound();
      
      setState(AppState.DONE);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An error occurred during video processing. Please try a different format.');
      setState(AppState.ERROR);
    }
  };

  const reset = () => {
    if (enhancedVideoUrl) {
      URL.revokeObjectURL(enhancedVideoUrl);
    }
    setState(AppState.IDLE);
    setFile(null);
    setEnhancedVideoUrl(null);
    setError(null);
    setProgress(0);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onLogoClick={reset} />
      
      <main className="flex-grow container mx-auto px-4 py-12 flex items-center justify-center">
        <div className="w-full max-w-4xl">
          {state === AppState.IDLE && (
            <div className="text-center">
              <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                Hi, Kuku!
              </h1>
              <p className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto">
                Clean your video audio in one click. Remove noise, enhance voice, and preserve the original tone with high-efficiency AI.
              </p>
              <Uploader onUpload={handleFileUpload} />
            </div>
          )}

          {state === AppState.PROCESSING && (
            <ProcessingView progress={progress} />
          )}

          {state === AppState.DONE && enhancedVideoUrl && (
            <ResultView 
              videoUrl={enhancedVideoUrl} 
              originalName={file?.name || 'video.mp4'} 
              onReset={reset} 
            />
          )}

          {state === AppState.ERROR && (
            <div className="bg-red-900/20 border border-red-500/50 p-8 rounded-2xl text-center">
              <i className="fas fa-exclamation-triangle text-4xl text-red-500 mb-4"></i>
              <h2 className="text-2xl font-bold mb-2">Processing Failed</h2>
              <p className="text-red-200 mb-6">{error}</p>
              <button 
                onClick={reset}
                className="px-6 py-2 bg-red-600 hover:bg-red-500 rounded-full font-semibold transition"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </main>

      <footer className="py-8 text-center text-gray-500 text-sm">
        Built with high-fidelity audio AI processing.
      </footer>
    </div>
  );
};

export default App;
