import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CirclesFour,
  DownloadSimple,
  FileSvg,
  FloppyDisk,
  ImageSquare,
  MagicWand,
  PaintBrush,
  Sparkle,
  SquaresFour,
  TextAa,
  UploadSimple,
  Waveform,
} from '@phosphor-icons/react';

type ToolId = 'dot' | 'halftone' | 'ascii' | 'pixel' | 'glitch';
type StyleId = 'newspaper' | 'neon' | 'riso' | 'arcade';

interface VisualTool {
  id: ToolId;
  name: string;
  meta: string;
  icon: React.ReactNode;
}

interface StylePreset {
  id: StyleId;
  name: string;
  prompt: string;
  palette: string[];
  config: {
    grid: number;
    dot: number;
    contrast: number;
    gamma: number;
  };
}

const tools: VisualTool[] = [
  { id: 'dot', name: 'Dot Matrix', meta: '点阵', icon: <SquaresFour weight="fill" className="w-5 h-5" /> },
  { id: 'halftone', name: 'Halftone', meta: '半调', icon: <CirclesFour weight="fill" className="w-5 h-5" /> },
  { id: 'ascii', name: 'ASCII', meta: '字符', icon: <TextAa weight="bold" className="w-5 h-5" /> },
  { id: 'pixel', name: 'Pixel Art', meta: '像素', icon: <ImageSquare weight="fill" className="w-5 h-5" /> },
  { id: 'glitch', name: 'Glitch', meta: '故障', icon: <Waveform weight="fill" className="w-5 h-5" /> },
];

const styles: StylePreset[] = [
  {
    id: 'newspaper',
    name: '复古报纸',
    prompt: '高反差黑白报纸印刷，粗颗粒圆点，带一点油墨压痕',
    palette: ['#f5f0df', '#151515', '#78756b'],
    config: { grid: 8, dot: 1.25, contrast: 64, gamma: 0.9 },
  },
  {
    id: 'neon',
    name: '霓虹广告牌',
    prompt: '黑底、青色和洋红发光点阵，像夜晚的电子广告屏',
    palette: ['#050505', '#00e5ff', '#ff3bd4'],
    config: { grid: 12, dot: 0.95, contrast: 42, gamma: 1.2 },
  },
  {
    id: 'riso',
    name: 'Riso 套印',
    prompt: '双色套印、纸张颗粒、轻微错位，适合展览海报',
    palette: ['#f1d995', '#e83f2f', '#2f64d6'],
    config: { grid: 10, dot: 1.1, contrast: 50, gamma: 1.05 },
  },
  {
    id: 'arcade',
    name: '街机像素',
    prompt: '90 年代街机游戏屏幕，方块点阵，高饱和颜色，硬边阴影',
    palette: ['#101014', '#d8ff3e', '#ff4b2f'],
    config: { grid: 16, dot: 0.85, contrast: 72, gamma: 1.35 },
  },
];

const gallery = [
  { title: 'Poster 014', tag: 'PNG', tone: '#00e5ff' },
  { title: 'Arcade Face', tag: 'SVG', tone: '#d8ff3e' },
  { title: 'Riso Field', tag: 'JSON', tone: '#ff4b2f' },
];

const VisualToolboxPrototype: React.FC = () => {
  const navigate = useNavigate();
  const [activeTool, setActiveTool] = useState<ToolId>('dot');
  const [activeStyle, setActiveStyle] = useState<StyleId>('neon');

  const selectedStyle = useMemo(
    () => styles.find((style) => style.id === activeStyle) || styles[0],
    [activeStyle]
  );

  const [paper, ink, accent] = selectedStyle.palette;

  return (
    <div
      className="visual-prototype min-h-screen text-[#f4f0e8]"
      style={{
        ['--paper' as string]: paper,
        ['--ink' as string]: ink,
        ['--accent' as string]: accent,
      }}
    >
      <style>{`
        .visual-prototype {
          font-family: "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace;
          background:
            linear-gradient(90deg, rgba(244,240,232,0.055) 1px, transparent 1px),
            linear-gradient(180deg, rgba(244,240,232,0.045) 1px, transparent 1px),
            radial-gradient(circle at 82% 18%, color-mix(in srgb, var(--accent) 20%, transparent), transparent 24%),
            radial-gradient(circle at 12% 78%, color-mix(in srgb, var(--paper) 14%, transparent), transparent 24%),
            #070706;
          background-size: 32px 32px, 32px 32px, auto, auto, auto;
        }
        .visual-prototype::before {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          background-image: radial-gradient(rgba(244,240,232,.38) .55px, transparent .55px);
          background-size: 5px 5px;
          opacity: .26;
          mix-blend-mode: overlay;
        }
        .prototype-preview {
          background:
            radial-gradient(circle, color-mix(in srgb, var(--accent) 88%, white 8%) 1.2px, transparent 1.8px),
            linear-gradient(135deg, color-mix(in srgb, var(--paper) 20%, transparent), transparent 34%),
            #050505;
          background-size: 12px 12px, auto, auto;
        }
        .prototype-scanline {
          background: repeating-linear-gradient(
            0deg,
            rgba(255,255,255,.055) 0 1px,
            transparent 1px 8px
          );
        }
        .prototype-meter {
          background:
            linear-gradient(90deg, var(--accent), var(--paper)),
            rgba(255,255,255,.08);
        }
      `}</style>

      <header className="relative z-10 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 md:px-7">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/65 transition-colors hover:bg-white hover:text-black"
              aria-label="返回首页"
              title="返回首页"
            >
              <ArrowLeft weight="bold" className="h-5 w-5" />
            </button>
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-white/45">Prototype / AI Visual Toolbox</p>
              <h1 className="mt-1 text-xl font-[800] tracking-normal text-white md:text-2xl">
                视觉风格化工作台
              </h1>
            </div>
          </div>
          <div className="hidden items-center gap-2 border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-white/55 md:flex">
            <Sparkle weight="fill" className="h-4 w-4 text-[var(--accent)]" />
            V0.1 Flow Prototype
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto grid max-w-[1440px] gap-5 px-5 py-5 md:px-7 lg:grid-cols-[300px_minmax(0,1fr)_320px]">
        <aside className="space-y-5">
          <section className="border border-white/12 bg-black/72 p-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">Input</p>
              <UploadSimple weight="bold" className="h-4 w-4 text-white/55" />
            </div>
            <div className="border border-dashed border-white/18 bg-white/[0.035] p-4">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border border-white/10 bg-black">
                <img
                  src="/default-dotmatrix.png"
                  alt="点阵预览素材"
                  className="h-full w-full object-cover opacity-90"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-[800] text-white">source-image.png</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/38">Ready</p>
                </div>
                <button className="border border-white/15 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-white/70 hover:bg-white hover:text-black">
                  Replace
                </button>
              </div>
            </div>
          </section>

          <section className="border border-white/12 bg-black/72 p-4">
            <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-white/45">Style Engine</p>
            <div className="space-y-3">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id)}
                  className={`flex w-full items-center justify-between border px-3 py-3 text-left transition-colors ${
                    activeTool === tool.id
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-black'
                      : 'border-white/10 bg-white/[0.025] text-white/72 hover:border-white/30'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    {tool.icon}
                    <span>
                      <span className="block text-xs font-[800]">{tool.name}</span>
                      <span className="mt-1 block text-[9px] uppercase tracking-[0.16em] opacity-60">{tool.meta}</span>
                    </span>
                  </span>
                  <ArrowRight weight="bold" className="h-4 w-4" />
                </button>
              ))}
            </div>
          </section>
        </aside>

        <section className="min-h-[720px] border border-white/12 bg-black/64">
          <div className="flex flex-col border-b border-white/10 md:flex-row md:items-center md:justify-between">
            <div className="p-5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">Live Canvas</p>
              <h2 className="mt-2 text-3xl font-[800] leading-none md:text-5xl">
                {selectedStyle.name}
              </h2>
            </div>
            <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 md:border-l md:border-t-0">
              {selectedStyle.palette.map((color) => (
                <div key={color} className="flex h-20 w-full min-w-[92px] flex-col justify-between p-3">
                  <span className="h-5 w-5 border border-white/30" style={{ backgroundColor: color }} />
                  <span className="text-[9px] uppercase tracking-[0.12em] text-white/45">{color}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid min-h-[560px] lg:grid-cols-[minmax(0,1fr)_220px]">
            <div className="relative flex items-center justify-center overflow-hidden p-5 md:p-8">
              <div className="prototype-preview relative flex aspect-[4/5] w-full max-w-[520px] items-center justify-center overflow-hidden border border-white/14 shadow-2xl shadow-black/50">
                <div className="prototype-scanline absolute inset-0 opacity-60" />
                <div className="absolute inset-8 border border-white/12" />
                <div className="absolute left-8 top-7 flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-white/58">
                  <MagicWand weight="fill" className="h-4 w-4 text-[var(--accent)]" />
                  AI Style Applied
                </div>
                <div
                  className="absolute h-[58%] w-[64%] rotate-[-12deg] rounded-full blur-[1px]"
                  style={{
                    background:
                      'radial-gradient(circle, color-mix(in srgb, var(--paper) 88%, white 8%) 0 1.5px, transparent 2px)',
                    backgroundSize: activeTool === 'pixel' ? '18px 18px' : '11px 11px',
                    filter: `contrast(${1 + selectedStyle.config.contrast / 100})`,
                  }}
                />
                <div
                  className="absolute bottom-[18%] right-[13%] h-[28%] w-[36%] rotate-[18deg]"
                  style={{
                    background:
                      activeTool === 'ascii'
                        ? 'repeating-linear-gradient(90deg, var(--accent) 0 7px, transparent 7px 14px)'
                        : 'radial-gradient(circle, var(--accent) 0 1.4px, transparent 2px)',
                    backgroundSize: activeTool === 'pixel' ? '16px 16px' : '9px 9px',
                    opacity: 0.9,
                  }}
                />
                <div className="relative z-10 text-center mix-blend-difference">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/70">Visual Synthesis</p>
                  <div className="mt-5 text-6xl font-[800] leading-[0.82] text-white md:text-8xl">
                    DOT<br />LAB
                  </div>
                </div>
                <div className="absolute inset-x-8 bottom-7 flex items-end justify-between border-t border-white/18 pt-4 text-[9px] uppercase tracking-[0.18em] text-white/52">
                  <span>{activeTool}</span>
                  <span>export-ready</span>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 p-5 lg:border-l lg:border-t-0">
              <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-white/45">AI Prompt</p>
              <div className="min-h-36 border border-white/10 bg-white/[0.035] p-4 text-xs leading-6 text-white/72">
                {selectedStyle.prompt}
              </div>
              <button className="mt-4 flex w-full items-center justify-center gap-2 bg-white px-4 py-3 text-[10px] font-[800] uppercase tracking-[0.18em] text-black hover:bg-[var(--accent)]">
                <MagicWand weight="fill" className="h-4 w-4" />
                Generate
              </button>
              <div className="mt-5 space-y-4">
                {Object.entries(selectedStyle.config).map(([key, value]) => (
                  <div key={key}>
                    <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-white/44">
                      <span>{key}</span>
                      <span>{value}</span>
                    </div>
                    <div className="h-1.5 bg-white/10">
                      <div
                        className="prototype-meter h-full"
                        style={{ width: `${Math.min(100, Number(value) * (key === 'dot' || key === 'gamma' ? 55 : 1.2))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <aside className="space-y-5">
          <section className="border border-white/12 bg-black/72 p-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">Presets</p>
              <PaintBrush weight="fill" className="h-4 w-4 text-white/55" />
            </div>
            <div className="space-y-3">
              {styles.map((style) => (
                <button
                  key={style.id}
                  onClick={() => setActiveStyle(style.id)}
                  className={`w-full border p-3 text-left transition-colors ${
                    activeStyle === style.id
                      ? 'border-[var(--accent)] bg-white text-black'
                      : 'border-white/10 bg-white/[0.025] text-white/72 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-[800]">{style.name}</span>
                    <span className="flex gap-1">
                      {style.palette.map((color) => (
                        <span key={color} className="h-3 w-3 border border-black/20" style={{ backgroundColor: color }} />
                      ))}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-[10px] leading-5 opacity-60">{style.prompt}</p>
                </button>
              ))}
            </div>
          </section>

          <section className="border border-white/12 bg-black/72 p-4">
            <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-white/45">Export</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'PNG', icon: <DownloadSimple weight="bold" className="h-4 w-4" /> },
                { label: 'SVG', icon: <FileSvg weight="bold" className="h-4 w-4" /> },
                { label: 'Save', icon: <FloppyDisk weight="bold" className="h-4 w-4" /> },
              ].map((item) => (
                <button
                  key={item.label}
                  className="flex h-16 flex-col items-center justify-center gap-2 border border-white/12 bg-white/[0.025] text-[10px] uppercase tracking-[0.12em] text-white/70 hover:bg-white hover:text-black"
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </section>

          <section className="border border-white/12 bg-black/72 p-4">
            <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-white/45">Recent Works</p>
            <div className="space-y-3">
              {gallery.map((item) => (
                <div key={item.title} className="flex items-center gap-3 border border-white/10 bg-white/[0.025] p-3">
                  <div
                    className="h-12 w-12 border border-white/12"
                    style={{
                      background: `radial-gradient(circle, ${item.tone} 1px, transparent 1.6px), #080808`,
                      backgroundSize: '8px 8px',
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-[800] text-white">{item.title}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-white/38">{item.tag}</p>
                  </div>
                  <ArrowRight weight="bold" className="h-4 w-4 text-white/40" />
                </div>
              ))}
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
};

export default VisualToolboxPrototype;
