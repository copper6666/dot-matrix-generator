import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DownloadSimple, ArrowLeft, Image as ImageIcon, X, List, Sparkle, MagicWand } from '@phosphor-icons/react';
import logoImage from '@/services/logo.png';
import { generateImage, ImageGenerationOptions } from '@/services/imageGenerationService';

const ImageGenerator: React.FC = () => {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image')) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setImageUrl(result);
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('请输入生成提示词');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const options: ImageGenerationOptions = {
        prompt: prompt,
        width: 1024,
        height: 1024,
      };

      const generatedImage = await generateImage(options);
      setImageUrl(generatedImage);
    } catch (err: any) {
      console.error('生成图片失败:', err);
      setError(err.message || '生成图片失败，请检查网络连接');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const link = document.createElement('a');
    link.download = `generated-image-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // 绘制图片到画布
  useEffect(() => {
    const canvas = canvasRef.current;
    const img = imgRef.current;
    const container = containerRef.current;
    
    if (!canvas || !img || !container || !imageUrl) return;
    
    if (!img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const maxWidth = container.clientWidth;
    const maxHeight = container.clientHeight;
    
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const containerAspect = maxWidth / maxHeight;
    
    let drawWidth = maxWidth;
    let drawHeight = maxHeight;
    
    if (imgAspect > containerAspect) {
      drawHeight = maxWidth / imgAspect;
    } else {
      drawWidth = maxHeight * imgAspect;
    }
    
    canvas.width = drawWidth;
    canvas.height = drawHeight;

    // 填充黑色背景
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, drawWidth, drawHeight);

    // 绘制图片
    ctx.drawImage(img, 0, 0, drawWidth, drawHeight);
  }, [imageUrl]);

  const buttonClass = "flex items-center gap-2 bg-black border border-white/20 text-white px-4 py-3 text-[10px] uppercase tracking-widest font-medium transition-all hover:bg-white hover:text-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-black disabled:hover:text-white";

  return (
    <div className="flex h-screen w-screen bg-black text-white overflow-hidden font-sans tracking-wide">
      
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-black text-white border border-white/20 md:hidden"
        style={{ borderWidth: '0.5px' }}
      >
        {isSidebarOpen ? <X weight="fill" className="w-5 h-5" /> : <List weight="fill" className="w-5 h-5" />}
      </button>

      {/* Back to Home Button */}
      <button
        onClick={() => navigate('/')}
        className="fixed top-4 left-16 md:left-4 z-50 p-2 bg-black text-white border border-white/20 hover:bg-white hover:text-black transition-all"
        style={{ borderWidth: '0.5px' }}
        title="返回首页"
      >
        <ArrowLeft weight="fill" className="w-5 h-5" />
      </button>

      {/* Sidebar */}
      <div 
        className={`
          fixed inset-y-0 left-0 z-40 w-80 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          bg-black shadow-2xl border-r border-white/10
        `}
      >
        <div className="h-full bg-black flex flex-col overflow-hidden text-sm font-sans selection:bg-white selection:text-black tracking-wide">
          
          <div className="p-6 border-b border-white/10 bg-black sticky top-0 z-10">
            <div className="flex items-center gap-3 mb-3">
              <img 
                src={logoImage} 
                alt="Logo"
                className="w-12 h-12 object-contain opacity-90"
                style={{ flexShrink: 0 }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <h1 className="text-3xl font-display font-[800] text-white tracking-wide leading-none flex gap-2">
                IMAGE<span className="text-white/50">GENERATOR</span>
              </h1>
            </div>
            <p className="text-[10px] uppercase tracking-[0.2em] leading-relaxed text-white/50">
              AI Image Generator<br />
              Powered by Free API
            </p>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
            
            {/* Generate Section */}
            <section>
              <div className="flex items-center gap-2 text-[10px] uppercase text-white font-normal mb-4 select-none tracking-wide">
                Generate Image
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] text-white/50 uppercase tracking-wide mb-2 block font-mono">
                    Prompt
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the image you want to generate... (e.g., 'A futuristic cityscape at sunset')"
                    className="w-full bg-black border border-white/10 text-white text-xs p-3 resize-none focus:outline-none focus:border-white/30 transition-colors rounded-none font-mono"
                    rows={4}
                    style={{ borderWidth: '0.5px' }}
                  />
                </div>

                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full py-3 border border-white/20 hover:border-white hover:bg-white hover:text-black text-[10px] uppercase tracking-widest text-white transition-all duration-300 flex items-center justify-center gap-2 rounded-none disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ borderWidth: '0.5px' }}
                >
                  {isGenerating ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white animate-spin rounded-full" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <MagicWand weight="fill" className="w-4 h-4" />
                      Generate
                    </>
                  )}
                </button>
              </div>
            </section>

            {/* Error Message */}
            {error && (
              <section>
                <div className="bg-red-900/20 border border-red-500/50 text-red-400 p-3 text-[10px] uppercase tracking-wide">
                  {error}
                </div>
              </section>
            )}

            {/* Upload Section */}
            <section>
              <div className="flex items-center gap-2 text-[10px] uppercase text-white font-normal mb-4 select-none tracking-wide">
                Upload Image (Optional)
              </div>
              
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-24 border border-dashed border-gray-800 hover:border-white hover:bg-white/5 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-3 group relative overflow-hidden rounded-none"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <ImageIcon weight="fill" className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                <span className="text-[10px] uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">Select Image</span>
              </div>
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileUpload}
              />
            </section>

          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative bg-black">
        
        <div ref={containerRef} className="w-full h-full relative bg-black overflow-hidden flex items-center justify-center">
          <canvas 
            ref={canvasRef} 
            className="block w-full h-full object-contain relative"
          />
          
          {!imageUrl && (
            <div className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none p-6">
              <Sparkle weight="fill" className="w-16 h-16 text-white/20 mb-4" />
              <p className="text-gray-500 text-[10px] md:text-xs uppercase tracking-[0.2em] font-mono text-center leading-relaxed max-w-lg">
                输入提示词生成图片
              </p>
            </div>
          )}
          
          {imageUrl && (
            <img 
              ref={imgRef} 
              src={imageUrl} 
              className="hidden" 
              crossOrigin="anonymous"
              onLoad={() => {
                const canvas = canvasRef.current;
                const img = imgRef.current;
                const container = containerRef.current;
                if (canvas && img && container) {
                  const ctx = canvas.getContext('2d');
                  if (ctx) {
                    const maxWidth = container.clientWidth;
                    const maxHeight = container.clientHeight;
                    const imgAspect = img.naturalWidth / img.naturalHeight;
                    const containerAspect = maxWidth / maxHeight;
                    let drawWidth = maxWidth;
                    let drawHeight = maxHeight;
                    if (imgAspect > containerAspect) {
                      drawHeight = maxWidth / imgAspect;
                    } else {
                      drawWidth = maxHeight * imgAspect;
                    }
                    canvas.width = drawWidth;
                    canvas.height = drawHeight;
                    ctx.fillStyle = '#000000';
                    ctx.fillRect(0, 0, drawWidth, drawHeight);
                    ctx.drawImage(img, 0, 0, drawWidth, drawHeight);
                  }
                }
              }}
            />
          )}
        </div>

        {/* Export Controls */}
        <div className="absolute top-6 right-6 z-50 flex gap-0 flex-wrap justify-end pointer-events-none">
          <div className="flex pointer-events-auto divide-x divide-white/20" style={{ border: 'none' }}>
            <button 
              onClick={handleDownload}
              disabled={!imageUrl}
              className={buttonClass}
              title="Export as PNG"
              style={{ borderWidth: '0.5px', borderImage: 'none' }}
            >
              <DownloadSimple weight="fill" className="w-4 h-4" /> PNG
            </button>
          </div>
        </div>

      </div>
      
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default ImageGenerator;
