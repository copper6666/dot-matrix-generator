import React, { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { EffectConfig, Preset, MediaState } from '../src/types';
import { PRESETS } from '../src/constants';
import { Image as ImageIcon, VideoCamera, ArrowRight, MagicWand } from '@phosphor-icons/react';
import logoImage from '@/services/logo.png';

interface ControlPanelProps {
  config: EffectConfig;
  onChange: (newConfig: EffectConfig) => void;
  onMediaChange: (media: MediaState) => void;
}

// --- Color Helpers ---

const hexToHsv = (hex: string) => {
    let r = 0, g = 0, b = 0;
    hex = hex.replace('#', '');
    if (hex.length === 3) {
      r = parseInt(hex[0] + hex[0], 16);
      g = parseInt(hex[1] + hex[1], 16);
      b = parseInt(hex[2] + hex[2], 16);
    } else if (hex.length === 6) {
      r = parseInt(hex.substring(0, 2), 16);
      g = parseInt(hex.substring(2, 4), 16);
      b = parseInt(hex.substring(4, 6), 16);
    }
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s, v = max;
    const d = max - min;
    s = max === 0 ? 0 : d / max;
    if (max !== min) {
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return { h: h * 360, s, v };
};

const hsvToRgb = (h: number, s: number, v: number) => {
    let r = 0, g = 0, b = 0;
    const i = Math.floor(h * 6);
    const f = h * 6 - i;
    const p = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);
    const mod = i % 6;
    if (mod === 0) { r = v; g = t; b = p; }
    else if (mod === 1) { r = q; g = v; b = p; }
    else if (mod === 2) { r = p; g = v; b = t; }
    else if (mod === 3) { r = p; g = q; b = v; }
    else if (mod === 4) { r = t; g = p; b = v; }
    else if (mod === 5) { r = v; g = p; b = q; }
    return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
};

const rgbToHex = (r: number, g: number, b: number) => {
    const toHex = (c: number) => {
        const hex = Math.max(0, Math.min(255, Math.round(c))).toString(16);
        return hex.length === 1 ? "0" + hex : hex;
    };
    return "#" + toHex(r) + toHex(g) + toHex(b);
};

// --- Components ---

const CustomColorPicker = ({ 
    value, 
    onChange, 
    onClose, 
    triggerRef 
}: { 
    value: string, 
    onChange: (val: string) => void, 
    onClose: () => void,
    triggerRef: React.RefObject<HTMLDivElement | null>
}) => {
    const [hsv, setHsv] = useState(hexToHsv(value));
    const [isDraggingSat, setIsDraggingSat] = useState(false);
    const [isDraggingHue, setIsDraggingHue] = useState(false);
    const pickerRef = useRef<HTMLDivElement>(null);
    const satRef = useRef<HTMLDivElement>(null);
    const hueRef = useRef<HTMLDivElement>(null);

    // Sync from prop if not dragging
    useEffect(() => {
       if (!isDraggingSat && !isDraggingHue) {
           setHsv(hexToHsv(value));
       }
    }, [value]);

    // Position logic
    const [pos, setPos] = useState({ top: -9999, left: -9999 }); // Init offscreen
    
    const updatePosition = useCallback(() => {
        if (triggerRef.current && pickerRef.current) {
            const triggerRect = triggerRef.current.getBoundingClientRect();
            // Get actual dimensions from the element
            const pickerRect = pickerRef.current.getBoundingClientRect();
            const pickerWidth = pickerRect.width || 256; // Fallback to w-64 = 256px
            const pickerHeight = pickerRect.height || 325; // Fallback height
            
            const gap = 8;
            const viewportW = window.innerWidth;
            const viewportH = window.innerHeight;

            // Default preference: Align top with trigger, place to the right
            let top = triggerRect.top;
            let left = triggerRect.right + gap;

            // 1. Horizontal Logic
            // If it overflows right, try placing it to the left of the trigger
            if (left + pickerWidth > viewportW - gap) {
                left = triggerRect.left - pickerWidth - gap;
            }

            // Clamp to screen bounds - ensure it never overflows horizontally
            if (left < gap) {
                left = gap;
            }
            if (left + pickerWidth > viewportW - gap) {
                left = Math.max(gap, viewportW - pickerWidth - gap);
            }

            // 2. Vertical Logic
            // If it overflows bottom, shift it up
            if (top + pickerHeight > viewportH - gap) {
                top = viewportH - pickerHeight - gap;
            }
            // If it overflows top, clamp to top
            if (top < gap) {
                top = gap;
            }
            // Final check: ensure bottom doesn't overflow
            if (top + pickerHeight > viewportH - gap) {
                top = Math.max(gap, viewportH - pickerHeight - gap);
            }

            setPos({ top, left });
        }
    }, []);

    useLayoutEffect(() => {
        // Use requestAnimationFrame to ensure DOM is fully rendered
        const rafId = requestAnimationFrame(() => {
            updatePosition();
            // Update again after a short delay to ensure accurate measurements
            setTimeout(updatePosition, 0);
        });
        
        // Update position on scroll and resize
        window.addEventListener('scroll', updatePosition, true);
        window.addEventListener('resize', updatePosition);
        
        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', updatePosition, true);
            window.removeEventListener('resize', updatePosition);
        };
    }, [updatePosition]);

    const updateColor = (newHsv: { h: number, s: number, v: number }) => {
        setHsv(newHsv);
        const rgb = hsvToRgb(newHsv.h / 360, newHsv.s, newHsv.v);
        onChange(rgbToHex(rgb.r, rgb.g, rgb.b));
    };

    const handleSatMove = (e: MouseEvent) => {
        if (!satRef.current) return;
        const rect = satRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
        updateColor({ ...hsv, s: x, v: 1 - y });
    };

    const handleHueMove = (e: MouseEvent) => {
        if (!hueRef.current) return;
        const rect = hueRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        updateColor({ ...hsv, h: x * 360 });
    };

    useEffect(() => {
        const move = (e: MouseEvent) => {
            if (isDraggingSat) { e.preventDefault(); handleSatMove(e); }
            if (isDraggingHue) { e.preventDefault(); handleHueMove(e); }
        };
        const up = () => {
            setIsDraggingSat(false);
            setIsDraggingHue(false);
        };
        if (isDraggingSat || isDraggingHue) {
            window.addEventListener('mousemove', move);
            window.addEventListener('mouseup', up);
        }
        return () => {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('mouseup', up);
        };
    }, [isDraggingSat, isDraggingHue, hsv]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (pickerRef.current && !pickerRef.current.contains(event.target as Node) && 
                triggerRef.current && !triggerRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    const rgb = hsvToRgb(hsv.h / 360, hsv.s, hsv.v);
    const hueColor = rgbToHex(hsvToRgb(hsv.h / 360, 1, 1).r, hsvToRgb(hsv.h / 360, 1, 1).g, hsvToRgb(hsv.h / 360, 1, 1).b);

    return createPortal(
        <div 
            ref={pickerRef}
            className="fixed z-[9999] bg-black border border-white/10 shadow-2xl p-4 w-64 rounded-none flex flex-col gap-4 font-mono text-xs"
            style={{ top: pos.top, left: pos.left, visibility: pos.top === -9999 ? 'hidden' : 'visible', borderWidth: '0.5px' }}
        >
            {/* Saturation Box */}
            <div 
                ref={satRef}
                className="w-full h-40 relative cursor-crosshair rounded-none overflow-hidden"
                style={{ backgroundColor: hueColor }}
                onMouseDown={(e) => { setIsDraggingSat(true); handleSatMove(e.nativeEvent); }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-white to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                <div 
                    className="absolute w-2 h-2 border border-black bg-white rounded-none shadow-sm -ml-1 -mt-1 pointer-events-none"
                    style={{ left: `${hsv.s * 100}%`, top: `${(1 - hsv.v) * 100}%` }}
                />
            </div>

            {/* Controls Row */}
            <div className="flex gap-3 items-center">
                <div className="w-6 h-6 rounded-none flex-shrink-0" style={{ backgroundColor: value, borderWidth: '0.5px', borderColor: 'rgba(0, 0, 0, 0)', borderStyle: 'solid', borderImage: 'none' }} />
                
                {/* Hue Slider */}
                <div 
                    ref={hueRef}
                    className="flex-1 h-3 relative cursor-pointer rounded-none overflow-hidden border border-gray-800"
                    style={{ background: 'linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)' }}
                    onMouseDown={(e) => { setIsDraggingHue(true); handleHueMove(e.nativeEvent); }}
                >
                    <div 
                        className="absolute w-2 h-full bg-white border-l border-r border-black/20 rounded-none -ml-1 pointer-events-none"
                        style={{ left: `${(hsv.h / 360) * 100}%` }}
                    />
                </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-white/10 w-full" />
            
            {/* RGB Inputs */}
            <div className="flex gap-2 justify-between">
                {['r', 'g', 'b'].map((c) => (
                    <div key={c} className="flex flex-col items-center gap-1">
                        <input 
                            value={rgb[c as keyof typeof rgb]}
                            onChange={(e) => {
                                const val = Math.max(0, Math.min(255, parseInt(e.target.value) || 0));
                                const newRgb = { ...rgb, [c]: val };
                                onChange(rgbToHex(newRgb.r, newRgb.g, newRgb.b));
                            }}
                            className="w-14 bg-black border rounded-none px-1 py-1.5 text-[12px] text-white text-center font-mono focus:outline-none focus:border-white focus:bg-white/5 transition-colors"
                            style={{ borderWidth: '0.5px', borderColor: 'rgba(255, 255, 255, 0.1)' }}
                        />
                        <span className="text-[12px] text-white/50 uppercase font-normal tracking-wider">{c}</span>
                    </div>
                ))}
            </div>
        </div>,
        document.body
    );
};

const ColorInput = ({ value, onChange, disabled }: { 
    value: string, 
    onChange: (val: string) => void, 
    disabled?: boolean 
}) => {
    const [localVal, setLocalVal] = useState(value.replace('#', ''));
    const [showPicker, setShowPicker] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const triggerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (document.activeElement !== inputRef.current) {
            setLocalVal(value.replace('#', ''));
        }
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/[^0-9a-fA-F]/g, '').slice(0, 6);
        setLocalVal(val);
    };

    const commit = () => {
        let val = localVal;
        if (val.length === 3 || val.length === 6) {
             onChange('#' + val);
        } else {
             setLocalVal(value.replace('#', ''));
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            commit();
            e.currentTarget.blur();
        }
    };

    return (
        <div className={`flex items-center gap-3 ${disabled ? 'opacity-30 pointer-events-none' : ''}`}>
            {showPicker && (
                <CustomColorPicker 
                    value={value} 
                    onChange={onChange} 
                    onClose={() => setShowPicker(false)}
                    triggerRef={triggerRef}
                />
            )}

            <div className="flex items-center gap-0.5 group cursor-text" onClick={() => inputRef.current?.focus()}>
                <span className="text-[10px] text-white/50 font-mono group-hover:text-white/50 transition-colors mt-[1px]">#</span>
                <input 
                    ref={inputRef}
                    type="text"
                    value={localVal}
                    onChange={handleChange}
                    onBlur={commit}
                    onKeyDown={handleKeyDown}
                    disabled={disabled}
                    className="w-11 bg-transparent text-[10px] font-mono text-left tracking-wider text-white/50 hover:text-white focus:text-white focus:outline-none transition-colors rounded-none p-0 m-0 border-none uppercase selection:bg-white selection:text-black"
                    spellCheck={false}
                />
            </div>
            
            <div 
                ref={triggerRef}
                className="relative w-3 h-3 group/color cursor-pointer"
                onClick={() => !disabled && setShowPicker(!showPicker)}
            >
                 <div 
                    className="absolute inset-0 w-full h-full bg-gray-800"
                    style={{ 
                        backgroundColor: value,
                        boxShadow: 'inset 0 0 0 1px rgba(255, 255, 255, 0.15)' 
                    }}
                 />
                 <div className="absolute -inset-1 transition-all duration-200" />
            </div>
        </div>
    )
};

const NumberInput = ({ value, onChange, min, max, step, className }: { 
    value: number, 
    onChange: (val: number) => void, 
    min: number, 
    max: number, 
    step: number,
    className?: string 
}) => {
    const [localVal, setLocalVal] = useState(value.toFixed(1));
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (document.activeElement !== inputRef.current) {
            setLocalVal(value.toFixed(1));
        }
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLocalVal(e.target.value);
    };

    const commit = () => {
        let val = parseFloat(localVal);
        if (isNaN(val)) {
            val = value;
        }
        val = Math.max(min, Math.min(max, val));
        onChange(val);
        setLocalVal(val.toFixed(1));
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            commit();
            e.currentTarget.blur();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            e.preventDefault();
            const direction = e.key === 'ArrowUp' ? 1 : -1;
            const multiplier = e.shiftKey ? 10 : 1;
            
            let current = parseFloat(localVal);
            if (isNaN(current)) current = value;
            
            let next = current + (step * multiplier * direction);
            next = Math.max(min, Math.min(max, next));
            next = parseFloat(next.toFixed(1));

            onChange(next);
            setLocalVal(next.toFixed(1));
        }
    };

    return (
        <input 
            ref={inputRef}
            type="text"
            value={localVal}
            onChange={handleChange}
            onBlur={commit}
            onKeyDown={handleKeyDown}
            className={className}
        />
    )
};

const Slider = ({ value, onChange, min, max, step }: { 
    value: number, 
    onChange: (val: number) => void, 
    min: number, 
    max: number, 
    step: number 
}) => {
    const hasZero = min < 0 && max > 0;
    const zeroPos = hasZero ? ((0 - min) / (max - min)) * 100 : 0;

    return (
        <div className="relative w-full h-4 flex items-center group/slider">
            <div className="absolute w-full h-1 bg-gray-800 rounded-none group-hover/slider:bg-gray-750 transition-colors">
                {hasZero && (
                    <div 
                        className="absolute top-0 bottom-0 w-px bg-gray-500"
                        style={{ left: `${zeroPos}%` }}
                    />
                )}
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer accent-white hover:accent-gray-300 focus:outline-none focus:ring-0 m-0 p-0"
            />
        </div>
    );
};

const ControlPanel: React.FC<ControlPanelProps> = ({ config, onChange, onMediaChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (key: keyof EffectConfig, value: any) => {
    onChange({ ...config, [key]: value });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const type = file.type.startsWith('video') ? 'video' : 'image';
    
    onMediaChange({
        url,
        type,
        aspectRatio: 1 
    });
  };

  const applyPreset = (preset: Preset) => {
    onChange(preset.config);
  };

  const sectionTitleClass = "flex items-center gap-2 text-[10px] uppercase text-white font-normal mb-4 select-none tracking-wide";
  const labelClass = "text-[10px] text-white/50 uppercase tracking-wide mb-1 block font-mono";
  const inputContainerClass = "group relative";
  const valueDisplayClass = "w-12 bg-transparent text-[10px] font-mono text-right tracking-wide py-1 text-white/50 hover:text-white focus:text-white focus:outline-none transition-colors duration-200 rounded-none cursor-text p-0 m-0 border-none";
  const rowClass = "flex items-center justify-between h-7"; 
  const rowLabelClass = "text-[10px] text-white/50 uppercase tracking-wide font-mono select-none";

  return (
    <div className="h-full bg-black border-r border-white/10 flex flex-col overflow-hidden text-sm font-sans selection:bg-white selection:text-black tracking-wide">
      
      <div className="p-6 border-b border-white/10 bg-black sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-3">
          <img 
            src={logoImage} 
            alt="Dot Matrix Logo"
            className="w-12 h-12 object-contain opacity-90"
            style={{ flexShrink: 0 }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <h1 className="text-3xl font-display font-[800] text-white tracking-wide leading-none flex gap-[8px]">DOT<span className="text-white/50">MATRIX</span></h1>
        </div>
        <p className="text-[10px] uppercase tracking-[0.2em] leading-relaxed text-white/50">
            Visual Synthesis Engine<br />
            Vibe Coding By Yuzy
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
        
        <section>
             <div className={sectionTitleClass}>
                Input Source
             </div>
             
             <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-full h-24 border border-dashed border-gray-800 hover:border-white hover:bg-white/5 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-3 group relative overflow-hidden rounded-none"
             >
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex gap-4 text-white/50 group-hover:text-white transition-colors">
                    <ImageIcon weight="fill" className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                    <VideoCamera weight="fill" className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
                </div>
                <span className="text-[10px] uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">Select Media File</span>
             </div>
             <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*,video/*" 
                className="hidden" 
                onChange={handleFileUpload}
            />
        </section>

        <section>
          <div className={sectionTitleClass}>
            System Presets
          </div>
          <div className="grid grid-cols-1 gap-px bg-gray-900 border border-gray-800 rounded-none">
            {PRESETS.map((preset) => (
              <button
                key={preset.name}
                onClick={() => applyPreset(preset)}
                className="text-left px-4 py-3 bg-black text-[10px] uppercase tracking-wider text-white/50 hover:text-white hover:bg-white/5 transition-all flex items-center justify-between group rounded-none"
              >
                <span>{preset.name}</span>
                <ArrowRight weight="bold" className="w-4 h-4 text-white/50 opacity-0 group-hover:opacity-100 group-hover:text-white transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0" />
              </button>
            ))}
          </div>
        </section>

        <section>
          <div className={sectionTitleClass}>
            Geometry
          </div>
          
          <div className="space-y-6">
             <div className={inputContainerClass}>
              <div className="flex justify-between mb-2 items-center">
                <label className={labelClass}>Grid Density</label>
                <NumberInput 
                    value={config.gridSize} 
                    onChange={(v) => handleChange('gridSize', v)}
                    min={4} max={50} step={1}
                    className={valueDisplayClass}
                />
              </div>
              <Slider
                min={4}
                max={50}
                step={1}
                value={config.gridSize}
                onChange={(v) => handleChange('gridSize', v)}
              />
            </div>

            <div className={inputContainerClass}>
              <div className="flex justify-between mb-2 items-center">
                <label className={labelClass}>Dot Scale</label>
                <NumberInput 
                    value={config.dotScale} 
                    onChange={(v) => handleChange('dotScale', v)}
                    min={0.1} max={2.0} step={0.1}
                    className={valueDisplayClass}
                />
              </div>
              <Slider
                min={0.1}
                max={2.0}
                step={0.1}
                value={config.dotScale}
                onChange={(v) => handleChange('dotScale', v)}
              />
            </div>
             
             <div className="grid grid-cols-2 gap-px bg-gray-900 border border-gray-800 rounded-none">
                {['circle', 'square'].map((s) => (
                    <button
                        key={s}
                        onClick={() => handleChange('shape', s)}
                        className={`py-2 text-[10px] uppercase tracking-widest transition-all duration-300 rounded-none ${
                            config.shape === s 
                            ? 'bg-white text-black font-bold' 
                            : 'bg-black text-white/50 hover:text-white'
                        }`}
                    >
                        {s}
                    </button>
                ))}
             </div>
          </div>
        </section>

        <section>
           <div className={sectionTitleClass}>
             Image Adjustments
           </div>
           
           <div className="space-y-6">
             <div className={inputContainerClass}>
                <div className="flex justify-between mb-2 items-center">
                  <label className={labelClass}>Brightness</label>
                  <NumberInput 
                    value={config.brightness} 
                    onChange={(v) => handleChange('brightness', v)}
                    min={-100} max={100} step={1}
                    className={valueDisplayClass}
                  />
                </div>
                <Slider
                  min={-100}
                  max={100}
                  step={1}
                  value={config.brightness}
                  onChange={(v) => handleChange('brightness', v)}
                />
             </div>

             <div className={inputContainerClass}>
                <div className="flex justify-between mb-2 items-center">
                  <label className={labelClass}>Contrast</label>
                  <NumberInput 
                    value={config.contrast} 
                    onChange={(v) => handleChange('contrast', v)}
                    min={-100} max={100} step={1}
                    className={valueDisplayClass}
                  />
                </div>
                <Slider
                  min={-100}
                  max={100}
                  step={1}
                  value={config.contrast}
                  onChange={(v) => handleChange('contrast', v)}
                />
             </div>

             <div className={inputContainerClass}>
                <div className="flex justify-between mb-2 items-center">
                  <label className={labelClass}>Gamma</label>
                  <NumberInput 
                    value={config.gamma} 
                    onChange={(v) => handleChange('gamma', v)}
                    min={0.1} max={3.0} step={0.1}
                    className={valueDisplayClass}
                  />
                </div>
                <Slider
                  min={0.1}
                  max={3.0}
                  step={0.1}
                  value={config.gamma}
                  onChange={(v) => handleChange('gamma', v)}
                />
             </div>

             <div className={inputContainerClass}>
                <div className="flex justify-between mb-2 items-center">
                  <label className={labelClass}>Smoothing</label>
                  <NumberInput 
                    value={config.smoothing} 
                    onChange={(v) => handleChange('smoothing', v)}
                    min={0} max={10} step={0.1}
                    className={valueDisplayClass}
                  />
                </div>
                <Slider
                  min={0}
                  max={10}
                  step={0.1}
                  value={config.smoothing}
                  onChange={(v) => handleChange('smoothing', v)}
                />
             </div>
           </div>
        </section>

        <section>
          <div className={sectionTitleClass}>
            Rendering
          </div>
          
          <div className="space-y-4">
             <div className="flex items-center justify-between border-b border-gray-900 pb-4 mb-2">
                 <span className={labelClass} style={{ marginBottom: 0 }}>Mode</span>
                 <div className="flex gap-2">
                    <button 
                        onClick={() => handleChange('colorMode', 'mono')}
                        className={`text-[10px] uppercase px-2 py-0.5 border tracking-widest transition-colors rounded-none ${config.colorMode === 'mono' ? 'border-white text-white' : 'border-transparent text-white/50 hover:text-white'}`}
                    >
                        Mono
                    </button>
                    <button 
                        onClick={() => handleChange('colorMode', 'original')}
                        className={`text-[10px] uppercase px-2 py-0.5 border tracking-widest transition-colors rounded-none ${config.colorMode === 'original' ? 'border-white text-white' : 'border-transparent text-white/50 hover:text-white'}`}
                    >
                        Color
                    </button>
                 </div>
             </div>

             <div className="space-y-3">
                 {config.colorMode === 'mono' && (
                    <div className={rowClass}>
                        <label className={rowLabelClass}>Fill</label>
                        <ColorInput
                            value={config.dotColor}
                            onChange={(v) => handleChange('dotColor', v)}
                        />
                    </div>
                 )}

                 <div className={rowClass}>
                    <label className={`${rowLabelClass} ${config.transparentBackground ? 'opacity-30' : ''}`}>Background</label>
                    <ColorInput
                        value={config.backgroundColor}
                        disabled={config.transparentBackground}
                        onChange={(v) => handleChange('backgroundColor', v)}
                    />
                 </div>

                 <label className={`${rowClass} cursor-pointer group`}>
                    <span className={`${rowLabelClass} group-hover:text-white transition-colors`}>Transparent</span>
                    <div className={`w-3 h-3 border border-gray-600 transition-colors rounded-none flex items-center justify-center ${config.transparentBackground ? 'bg-white border-white' : 'bg-transparent'}`}>
                        <input 
                            type="checkbox"
                            className="hidden"
                            checked={config.transparentBackground}
                            onChange={(e) => handleChange('transparentBackground', e.target.checked)}
                        />
                    </div>
                </label>

                <label className={`${rowClass} cursor-pointer group`}>
                    <span className={`${rowLabelClass} group-hover:text-white transition-colors`}>Invert Luma</span>
                    <div className={`w-3 h-3 border border-gray-600 transition-colors rounded-none flex items-center justify-center ${config.invert ? 'bg-white border-white' : 'bg-transparent'}`}>
                        <input 
                            type="checkbox"
                            className="hidden"
                            checked={config.invert}
                            onChange={(e) => handleChange('invert', e.target.checked)}
                        />
                    </div>
                </label>
             </div>
          </div>
        </section>

         <section className="pt-4">
          <button 
            onClick={() => {
                onChange(PRESETS[0].config);
            }}
            className="w-full py-3 border border-gray-800 hover:border-white hover:bg-white hover:text-black text-[10px] uppercase tracking-widest text-white/50 transition-all duration-300 flex items-center justify-center gap-2 rounded-none"
          >
             Reset System
          </button>
        </section>

      </div>
    </div>
  );
};

export default ControlPanel;
