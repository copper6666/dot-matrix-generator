import React, { useRef, useEffect, useState, useImperativeHandle, forwardRef } from 'react';
import { EffectConfig, MediaState, VisualizerHandle } from '../src/types';

interface VisualizerProps {
  config: EffectConfig;
  media: MediaState;
}

const Visualizer = forwardRef<VisualizerHandle, VisualizerProps>(({ config, media }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const requestRef = useRef<number | null>(null);
  
  // Offscreen canvas for analyzing pixel data
  const analysisCanvas = useRef<HTMLCanvasElement | null>(null);

  // Recording State
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    if (!analysisCanvas.current) {
      analysisCanvas.current = document.createElement('canvas');
    }
  }, []);

  useImperativeHandle(ref, () => ({
    isRecording,
    startRecording: () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      try {
        const stream = canvas.captureStream(30); // 30 FPS
        const recorder = new MediaRecorder(stream, {
          mimeType: 'video/webm;codecs=vp9'
        });

        recordedChunksRef.current = [];
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) {
            recordedChunksRef.current.push(e.data);
          }
        };

        recorder.onstop = () => {
          const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `dot-matrix-video-${Date.now()}.webm`;
          a.click();
          URL.revokeObjectURL(url);
          setIsRecording(false);
        };

        recorder.start();
        setIsRecording(true);
        mediaRecorderRef.current = recorder;
      } catch (e) {
        console.error("Failed to start recording", e);
      }
    },
    stopRecording: () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    }
  }));

  const draw = () => {
    try {
        const canvas = canvasRef.current;
        const anaCanvas = analysisCanvas.current;
        
        if (!canvas || !anaCanvas || !containerRef.current) return;

        let source: HTMLVideoElement | HTMLImageElement | null = null;
        if (media.type === 'video' && videoRef.current) source = videoRef.current;
        if (media.type === 'image' && imgRef.current) source = imgRef.current;

        const container = containerRef.current;
        // Safety check for 0 dimensions
        if (container.clientWidth === 0 || container.clientHeight === 0) return;

        if (canvas.width !== container.clientWidth || canvas.height !== container.clientHeight) {
            canvas.width = container.clientWidth;
            canvas.height = container.clientHeight;
        }

        // If no media, don't draw anything on canvas to show empty state
        if (!source || !media.url) {
            // Clear canvas when no media - use alpha: true to make it transparent
            const ctx = canvas.getContext('2d', { alpha: true });
            if (ctx) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
            return;
        }

        const ctx = canvas.getContext('2d', { alpha: false }); // Optimize for no alpha on main canvas if possible
        const anaCtx = anaCanvas.getContext('2d', { willReadFrequently: true });
        
        if (!ctx || !anaCtx) return;

        // Clear background
        if (config.transparentBackground) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        } else {
            ctx.fillStyle = config.backgroundColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        const cols = Math.ceil(canvas.width / config.gridSize);
        const rows = Math.ceil(canvas.height / config.gridSize);

        // Safety check to prevent IndexSizeError
        if (cols <= 0 || rows <= 0) return;

        if (anaCanvas.width !== cols || anaCanvas.height !== rows) {
            anaCanvas.width = cols;
            anaCanvas.height = rows;
        }

        // Calculate aspect ratio dynamically
        let sourceAspect = media.aspectRatio || 1.5;
        if (source instanceof HTMLImageElement && source.naturalWidth && source.naturalHeight) {
            sourceAspect = source.naturalWidth / source.naturalHeight;
        } else if (source instanceof HTMLVideoElement && source.videoWidth && source.videoHeight) {
            sourceAspect = source.videoWidth / source.videoHeight;
        }
        
        const canvasAspect = canvas.width / canvas.height;
        
        let drawW, drawH, offsetX, offsetY;
        
        // CONTAIN logic
        if (sourceAspect > canvasAspect) {
            drawW = cols;
            drawH = cols / sourceAspect;
            offsetX = 0;
            offsetY = (rows - drawH) / 2;
        } else {
            drawH = rows;
            drawW = rows * sourceAspect;
            offsetX = (cols - drawW) / 2;
            offsetY = 0;
        }

        // Apply Smoothing
        anaCtx.filter = config.smoothing > 0 ? `blur(${config.smoothing}px)` : 'none';
        anaCtx.clearRect(0, 0, cols, rows); 
        anaCtx.drawImage(source, offsetX, offsetY, drawW, drawH);
        anaCtx.filter = 'none';

        let imgData: ImageData;
        try {
            imgData = anaCtx.getImageData(0, 0, cols, rows);
        } catch (e) {
            console.warn("Cannot access image data (CORS or invalid size)", e);
            return;
        }

        const pixels = imgData.data;

        const isMono = config.colorMode === 'mono';
        const isCircle = config.shape === 'circle';
        const twoPi = Math.PI * 2;
        
        // --- PERFORMANCE OPTIMIZATION: LOOKUP TABLE (LUT) ---
        // Pre-calculate color transformations (Contrast, Brightness, Gamma) 
        // to avoid doing Math.pow and expensive multiplies per pixel.
        const lut = new Uint8Array(256);
        const contrastVal = config.contrast * 2.55; 
        const contrastFactor = (259 * (contrastVal + 255)) / (255 * (259 - contrastVal));
        const brightnessVal = config.brightness;
        const gammaVal = config.gamma;

        for (let i = 0; i < 256; i++) {
            let val = i;
            // Contrast
            if (config.contrast !== 0) {
                val = contrastFactor * (val - 128) + 128;
            }
            // Brightness
            val += brightnessVal;
            // Clamp before Gamma
            val = val < 0 ? 0 : (val > 255 ? 255 : val);
            
            // Gamma
            if (config.gamma !== 1) {
                val = 255 * Math.pow(val / 255, 1 / gammaVal);
            }
            // Final Clamp
            lut[i] = val < 0 ? 0 : (val > 255 ? 255 : val);
        }

        // --- DRAWING LOOP ---
        
        // Optimization: Batch drawing for mono mode to reduce Canvas API calls
        if (isMono) {
            ctx.fillStyle = config.dotColor;
            ctx.beginPath();
        }

        let ptr = 0;
        const gridSize = config.gridSize;
        const dotScale = config.dotScale;
        const threshold = config.threshold;
        const minDotSize = config.minDotSize;
        const invert = config.invert;
        
        // Use local vars for grid center offset
        const halfGrid = gridSize / 2;

        for (let y = 0; y < rows; y++) {
            const posY = y * gridSize + halfGrid;
            
            for (let x = 0; x < cols; x++) {
                // Read from LUT
                const r = lut[pixels[ptr]];
                const g = lut[pixels[ptr + 1]];
                const b = lut[pixels[ptr + 2]];
                const a = pixels[ptr + 3];
                ptr += 4;

                if (a < 50) continue;

                let brightness = (r * 0.299 + g * 0.587 + b * 0.114);
                if (invert) brightness = 255 - brightness;
                
                if (brightness < threshold) continue;

                const normalizedBright = brightness / 255;
                const size = gridSize * dotScale * normalizedBright;
                
                if (size < minDotSize) continue;

                const posX = x * gridSize + halfGrid;

                if (isMono) {
                    // Batched Path Construction
                    if (isCircle) {
                        const radius = size / 2;
                        ctx.moveTo(posX + radius, posY);
                        ctx.arc(posX, posY, radius, 0, twoPi);
                    } else {
                        // Rects are faster to add to path
                        ctx.rect(posX - size / 2, posY - size / 2, size, size);
                    }
                } else {
                    // Original Color Mode (Individual Draw Calls)
                    ctx.fillStyle = `rgb(${r},${g},${b})`;
                    
                    if (isCircle) {
                        ctx.beginPath();
                        ctx.arc(posX, posY, size / 2, 0, twoPi);
                        ctx.fill();
                    } else {
                        // fillRect is faster than beginPath+rect+fill for single shape
                        ctx.fillRect(posX - size / 2, posY - size / 2, size, size);
                    }
                }
            }
        }

        if (isMono) {
            ctx.fill();
        }

        if (media.type === 'video') {
            requestRef.current = requestAnimationFrame(draw);
        }

    } catch (err) {
        console.error("Visualizer Draw Error:", err);
    }
  };

  useEffect(() => {
    draw();
    // Safety re-draw to catch image loading
    if (media.type !== 'video' && requestRef.current) {
         cancelAnimationFrame(requestRef.current);
    }
    const timer = setTimeout(draw, 100); 
    
    return () => {
      clearTimeout(timer);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [config, media]);

  useEffect(() => {
      if (videoRef.current) {
          videoRef.current.play().catch(() => {});
          videoRef.current.loop = true;
          videoRef.current.muted = true;
      }
  }, [media.url]);

  return (
    <div ref={containerRef} className="w-full h-full relative bg-black overflow-hidden flex items-center justify-center">
        {/* Futuristic grid background for transparency */}
        {config.transparentBackground && (
             <div className="absolute inset-0 opacity-10 pointer-events-none" 
                 style={{
                     backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
                     backgroundSize: '40px 40px'
                 }} 
            />
        )}
        
        <canvas 
            ref={canvasRef} 
            className={`block w-full h-full object-contain relative ${!media.url ? 'z-0' : 'z-10'}`}
        />

        {!media.url && (
           <div className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none p-6">
              <img 
                src="/default-dotmatrix.png" 
                alt="Default Dot Matrix Preview"
                className="w-auto h-auto max-w-[80%] max-h-[60%] object-contain opacity-90 mb-8"
                style={{ 
                  display: 'block',
                  minHeight: '200px',
                  minWidth: '200px'
                }}
                onError={(e) => {
                  // Fallback if image doesn't exist
                  console.error('Failed to load default image:', e);
                  console.error('Image src:', e.currentTarget.src);
                  e.currentTarget.style.display = 'none';
                }}
                onLoad={(e) => {
                  console.log('Default image loaded successfully');
                  console.log('Image dimensions:', e.currentTarget.naturalWidth, 'x', e.currentTarget.naturalHeight);
                }}
              />
              <p className="text-gray-500 text-[10px] md:text-xs uppercase tracking-[0.2em] font-mono text-center leading-relaxed max-w-lg">
                Rendered effects from your uploaded images/videos will appear here.
              </p>
           </div>
        )}
        
        {media.type === 'video' && media.url && (
            <video 
                ref={videoRef} 
                src={media.url} 
                className="hidden" 
                crossOrigin="anonymous"
                playsInline
                onLoadedMetadata={() => draw()}
            />
        )}
        
        {media.type === 'image' && media.url && (
            <img 
                ref={imgRef} 
                src={media.url} 
                className="hidden" 
                crossOrigin="anonymous"
                onLoad={() => draw()}
            />
        )}
    </div>
  );
});

Visualizer.displayName = 'Visualizer';

export default Visualizer;