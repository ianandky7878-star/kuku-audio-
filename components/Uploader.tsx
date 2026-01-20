
import React, { useRef, useState } from 'react';

interface UploaderProps {
  onUpload: (file: File) => void;
}

const Uploader: React.FC<UploaderProps> = ({ onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) {
      onUpload(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative group cursor-pointer
        border-2 border-dashed rounded-3xl p-16
        transition-all duration-300
        ${isDragging ? 'border-indigo-500 bg-indigo-500/10 scale-[1.02]' : 'border-white/20 hover:border-indigo-500/50 hover:bg-white/5'}
      `}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="video/*"
        className="hidden"
      />
      
      <div className="flex flex-col items-center gap-6">
        <div className={`
          w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-500
          ${isDragging ? 'scale-110 bg-indigo-500' : 'bg-white/10 group-hover:scale-110 group-hover:bg-indigo-500/20'}
        `}>
          <i className={`fas fa-cloud-upload-alt text-3xl ${isDragging ? 'text-white' : 'text-indigo-400'}`}></i>
        </div>
        
        <div>
          <h3 className="text-2xl font-semibold mb-2">Drop your video here</h3>
          <p className="text-gray-400">or click to browse from your computer</p>
        </div>

        <div className="flex gap-4 mt-4">
          <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full">
            <i className="fas fa-check text-green-500"></i> MP4 / MOV / AVI
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full">
            <i className="fas fa-check text-green-500"></i> Max 500MB
          </div>
        </div>
      </div>
    </div>
  );
};

export default Uploader;
