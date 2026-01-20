
/**
 * Professional Audio & Video Muxing Service
 * Preserves original video duration and quality while cleaning audio.
 */

export async function processAudio(file: File, onProgress: (progress: number) => void): Promise<Blob> {
  const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  // 1. Convert video to ArrayBuffer for decoding
  const arrayBuffer = await file.arrayBuffer();
  onProgress(10);

  // 2. Decode audio data from video
  const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
  onProgress(25);

  // 3. Create OfflineAudioContext for professional rendering
  const offlineCtx = new OfflineAudioContext(
    audioBuffer.numberOfChannels,
    audioBuffer.length,
    audioBuffer.sampleRate
  );

  const source = offlineCtx.createBufferSource();
  source.buffer = audioBuffer;

  // --- PROFESSIONAL ENHANCEMENT CHAIN (Zero Pitch Shift) ---
  
  // High-pass to remove sub-harmonic rumble
  const hpFilter = offlineCtx.createBiquadFilter();
  hpFilter.type = 'highpass';
  hpFilter.frequency.value = 90;

  // Notch filter for 60Hz hum removal
  const notch60 = offlineCtx.createBiquadFilter();
  notch60.type = 'notch';
  notch60.frequency.value = 60;
  notch60.Q.value = 15;

  // Voice clarity boost (Presence)
  const voiceEnhancer = offlineCtx.createBiquadFilter();
  voiceEnhancer.type = 'peaking';
  voiceEnhancer.frequency.value = 3200;
  voiceEnhancer.Q.value = 1.2;
  voiceEnhancer.gain.value = 4;

  // Professional Dynamics Compressor to normalize levels
  const compressor = offlineCtx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-20, offlineCtx.currentTime);
  compressor.knee.setValueAtTime(30, offlineCtx.currentTime);
  compressor.ratio.setValueAtTime(3, offlineCtx.currentTime);
  compressor.attack.setValueAtTime(0.005, offlineCtx.currentTime);
  compressor.release.setValueAtTime(0.15, offlineCtx.currentTime);

  // Final stage gain
  const outputGain = offlineCtx.createGain();
  outputGain.gain.value = 1.5;

  source.connect(hpFilter);
  hpFilter.connect(notch60);
  notch60.connect(voiceEnhancer);
  voiceEnhancer.connect(compressor);
  compressor.connect(outputGain);
  outputGain.connect(offlineCtx.destination);

  source.start(0);
  const renderedBuffer = await offlineCtx.startRendering();
  onProgress(45);

  // 4. Mux back with original video at 1:1 speed
  return await muxVideoAndAudio(file, renderedBuffer, onProgress);
}

async function muxVideoAndAudio(originalFile: File, processedAudio: AudioBuffer, onProgress: (p: number) => void): Promise<Blob> {
  const video = document.createElement('video');
  video.src = URL.createObjectURL(originalFile);
  video.muted = true;
  video.playsInline = true;
  
  await new Promise((resolve) => {
    video.onloadedmetadata = resolve;
  });

  // CRITICAL: We capture the stream from the video element
  const stream = (video as any).captureStream ? (video as any).captureStream() : (video as any).mozCaptureStream();
  const videoTracks = stream.getVideoTracks();

  if (videoTracks.length === 0) {
    throw new Error("Unable to identify video tracks.");
  }

  // Set up the processed audio stream
  const audioCtx = new AudioContext();
  const source = audioCtx.createBufferSource();
  source.buffer = processedAudio;
  const destination = audioCtx.createMediaStreamDestination();
  source.connect(destination);
  const audioTracks = destination.stream.getAudioTracks();

  // Combine original video with processed audio
  const combinedStream = new MediaStream([...videoTracks, ...audioTracks]);
  
  // Use maximum possible bitrates to maintain original quality
  const options = { 
    mimeType: 'video/mp4;codecs=avc1,aac',
    videoBitsPerSecond: 25000000, // 25 Mbps (Ultra High Quality)
    audioBitsPerSecond: 320000  // 320 kbps (Studio Audio)
  };

  // Fallback if MP4 is not directly supported for recording in this browser
  if (!MediaRecorder.isTypeSupported(options.mimeType)) {
    (options as any).mimeType = 'video/webm;codecs=vp9,opus';
  }

  const recorder = new MediaRecorder(combinedStream, options);
  const chunks: BlobPart[] = [];

  return new Promise((resolve, reject) => {
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };

    recorder.onstop = () => {
      URL.revokeObjectURL(video.src);
      const finalBlob = new Blob(chunks, { type: 'video/mp4' });
      onProgress(100);
      resolve(finalBlob);
    };

    recorder.onerror = reject;

    // IMPORTANT: Play at 1.0x speed to ensure exact duration and frame-perfect capture
    video.playbackRate = 1.0; 
    source.start(0);
    video.play();
    recorder.start();

    const checkProgress = setInterval(() => {
      if (video.duration) {
        const p = (video.currentTime / video.duration) * 55;
        onProgress(45 + p);
      }
      if (video.ended) {
        clearInterval(checkProgress);
        recorder.stop();
        source.stop();
      }
    }, 200);
  });
}
