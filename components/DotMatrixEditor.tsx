import React, { useState, useRef } from 'react';
import ControlPanel from './ControlPanel';
import Visualizer from './Visualizer';
import { DEFAULT_CONFIG } from '../src/constants';
import { EffectConfig, MediaState, VisualizerHandle } from '../src/types';
import { DownloadSimple, X, Square, Circle, ShareNetwork } from '@phosphor-icons/react';
import { generatePoster } from '../utils/posterGenerator';

const DotMatrixEditor: React.FC = () => {
  const [config, setConfig] = useState<EffectConfig>(DEFAULT_CONFIG);
  const [media, setMedia] = useState<MediaState>({ 
    url: null, 
    type: null, 
    aspectRatio: 1 
  });
  const [isRecording, setIsRecording] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [posterUrl, setPosterUrl] = useState<string | null>(null);
  const [sourceCanvasUrl, setSourceCanvasUrl] = useState<string | null>(null);
  
  const visualizerRef = useRef<VisualizerHandle>(null);

  const handleDownloadPng = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    
    const link = document.createElement('a');
    link.download = `dot-matrix-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    
    try {
      setSourceCanvasUrl(canvas.toDataURL('image/png'));
      const url = await generatePoster(canvas);
      setPosterUrl(url);
      setIsShareModalOpen(true);
    } catch (error) {
      console.error("Failed to generate poster:", error);
    }
  };

  const toggleRecording = () => {
      if (visualizerRef.current) {
          if (isRecording) {
              visualizerRef.current.stopRecording();
              setIsRecording(false);
          } else {
              visualizerRef.current.startRecording();
              setIsRecording(true);
          }
      }
  };

  const buttonClass = "flex items-center gap-2 bg-black border border-white/20 text-white px-4 py-3 text-[10px] uppercase tracking-widest font-medium transition-all hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-black disabled:hover:text-white";

  return (
    <div className="flex h-screen w-screen bg-black text-white overflow-hidden font-sans tracking-wide">
      
      {/* Sidebar */}
      <div className="h-full w-80 bg-black shadow-2xl border-r border-white/10 flex-shrink-0">
        <ControlPanel 
            config={config} 
            onChange={setConfig} 
            onMediaChange={setMedia}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative bg-black">
        
        <Visualizer ref={visualizerRef} config={config} media={media} />

        {/* Export Controls */}
        <div className="absolute top-6 right-6 z-50 flex gap-0 flex-wrap justify-end pointer-events-none">
           <div className="flex pointer-events-auto divide-x divide-white/20" style={{ border: 'none' }}>
             <button 
              onClick={handleDownloadPng}
              disabled={!media.url}
              className={buttonClass}
              title="Export as PNG Image"
              style={{ borderWidth: '0.5px', borderImage: 'none' }}
             >
               <DownloadSimple weight="fill" className="w-4 h-4" /> PNG
             </button>

             <button 
              onClick={toggleRecording}
              disabled={!media.url}
              className={`${buttonClass} ${isRecording ? 'text-red-500 hover:text-red-500 animate-pulse' : ''}`}
              title="Record Video (WebM)"
              style={{ borderWidth: '0.5px 0.5px 0.5px 0px', borderImage: 'none' }}
             >
               {isRecording ? <Square weight="fill" className="w-4 h-4 fill-current" /> : <Circle weight="fill" className="w-4 h-4 fill-current" />}
               {isRecording ? 'STOP' : 'REC'}
             </button>

             <button
              onClick={handleShare}
              disabled={!media.url}
              className={buttonClass}
              title="Create Share Poster"
              style={{ borderWidth: '0.5px 0.5px 0.5px 0px', borderImage: 'none' }}
             >
                <ShareNetwork weight="fill" className="w-4 h-4" /> SHARE
             </button>
           </div>
        </div>

      </div>

      {/* Share Poster Modal */}
      {isShareModalOpen && posterUrl && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 animate-backdrop-enter">
              <div className="relative flex flex-col items-center max-w-4xl w-full max-h-[90vh] animate-modal-enter">
                  
                  <button 
                    onClick={() => setIsShareModalOpen(false)} 
                    className="absolute -top-12 right-0 md:right-0 p-2 text-gray-400 hover:text-white transition-colors"
                  >
                      <X weight="bold" className="w-6 h-6" />
                  </button>

                  <div 
                    className="overflow-auto w-full flex justify-center custom-scrollbar mb-6 border border-white/10 shadow-2xl bg-[#050505]"
                    style={{ 
                      userSelect: 'text',
                      WebkitUserSelect: 'text',
                      MozUserSelect: 'text',
                      msUserSelect: 'text'
                    }}
                  >
                    {sourceCanvasUrl && (
                      <div 
                        className="bg-black p-8 max-w-full select-text"
                        style={{ 
                          fontFamily: '"SF Mono", Menlo, Monaco, Consolas, monospace',
                          userSelect: 'text',
                          WebkitUserSelect: 'text',
                          MozUserSelect: 'text',
                          msUserSelect: 'text',
                          display: 'flex',
                          flexDirection: 'column'
                        }}
                      >
                        <div className="mb-8 select-text" style={{ display: 'flex', flexDirection: 'column', marginBottom: '0px', gap: '8px' }}>
                          <h1 className="text-[32px] font-[800] leading-none mb-4 select-text" style={{ color: '#ffffff', display: 'flex', flexFlow: 'row', gap: '8px', marginBottom: '0px' }}>
                            DOT<span style={{ color: 'rgba(255, 255, 255, 0.5)', marginLeft: '4px' }}>MATRIX</span>
                          </h1>
                          <p className="text-xs select-text" style={{ color: 'rgba(255, 255, 255, 0.5)', letterSpacing: '0.2em', display: 'flex' }}>
                            VISUAL SYNTHESIS ENGINE
                          </p>
                        </div>

                        <div className="my-8" style={{ marginTop: '16px', marginBottom: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '460px', width: '100%' }}>
                          <img 
                            src={sourceCanvasUrl} 
                            alt="Dot Matrix Visualization" 
                            className="max-h-[60vh] w-auto object-contain block select-none"
                            style={{ display: 'block', userSelect: 'none', pointerEvents: 'none', width: '100%', height: '100%' }}
                            draggable={false}
                          />
                        </div>

                        <div className="mt-8 pt-6 border-t border-[#222222] select-text" style={{ marginTop: '0px' }}>
                          <div className="flex justify-between items-center text-[10px]" style={{ color: '#444444' }}>
                            <span className="select-text">{new Date().toLocaleDateString().toUpperCase()}</span>
                            <span className="select-text">VIBE CODING BY YUZY</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4">
                      <a 
                        href={posterUrl} 
                        download={`dotmatrix-poster-${Date.now()}.png`}
                        className="flex items-center gap-2 bg-white text-black px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-gray-200 transition-colors"
                      >
                         <DownloadSimple weight="fill" className="w-4 h-4" /> Download Poster
                      </a>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default DotMatrixEditor;
