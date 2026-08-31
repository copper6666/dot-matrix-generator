import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowSquareOut,
  Circle,
  DownloadSimple,
  FunnelSimple,
  GridFour,
  Lightning,
  Palette,
  SquaresFour,
} from '@phosphor-icons/react';

type PosterMood = '全部' | '黑白人像' | '彩色半调' | 'Riso复古' | '字体实验' | '科技霓虹';

interface PosterReference {
  id: string;
  title: string;
  source: string;
  url: string;
  mood: Exclude<PosterMood, '全部'>;
  palette: string[];
  keywords: string[];
  generatorNotes: string;
  composition: 'portrait' | 'split' | 'type' | 'wave' | 'riso' | 'grid';
}

const filters: PosterMood[] = ['全部', '黑白人像', '彩色半调', 'Riso复古', '字体实验', '科技霓虹'];

const references: PosterReference[] = [
  {
    id: 'raster-portrait',
    title: 'Giant Dot Portrait',
    source: 'Rasterbator Templates',
    url: 'https://rasterbator.org/templates/',
    mood: '黑白人像',
    palette: ['#f2f2f2', '#111111', '#8f8f8f'],
    keywords: ['高反差', '大圆点', '留白标题', '墙面张贴'],
    generatorNotes: '适合用大网格、单色模式、强对比和低平滑度，把人像压成远看清晰近看抽象的海报。',
    composition: 'portrait',
  },
  {
    id: 'halftone-gradient',
    title: 'Gradient Halftone Sheets',
    source: 'Vecteezy Halftone Posters',
    url: 'https://www.vecteezy.com/vector-art/66878130-a-set-of-abstract-halftone-posters-featuring-creative-typography-and-gradient-dot-patterns-ideal-for-modern-wall-art-prints-branding-or-digital-inspiration-visuals',
    mood: '彩色半调',
    palette: ['#ff4057', '#ffd24a', '#00b7c2', '#181818'],
    keywords: ['CMYK感', '渐变', '圆点密度', '现代展览'],
    generatorNotes: '适合保留原图颜色，再叠加亮色标题条；网格不要太小，让点阵颗粒成为主视觉。',
    composition: 'split',
  },
  {
    id: 'riso-three-color',
    title: 'Three Colour Riso',
    source: 'Behance Risograph Posters',
    url: 'https://www.behance.net/gallery/96119225/Three-Colour-Risograph-Printed-Posters-2020',
    mood: 'Riso复古',
    palette: ['#ef3e36', '#1f5fbf', '#f4e2a3', '#1a1a1a'],
    keywords: ['套印', '纸张噪点', '双色叠加', '复古印刷'],
    generatorNotes: '适合做预设模板：限制 2-3 个专色，加入纸张背景、错位叠印和轻微颗粒。',
    composition: 'riso',
  },
  {
    id: 'dot-matrix-cmyk',
    title: 'Dot Matrix CMYK',
    source: 'Behance Dot Matrix CMYK',
    url: 'https://www.behance.net/gallery/6828653/Dot-Matrix-CMYK',
    mood: '字体实验',
    palette: ['#00a8ff', '#ff2d95', '#ffe600', '#101010'],
    keywords: ['巨型字体', '网格系统', '印刷实验', 'CMYK'],
    generatorNotes: '适合给海报生成器加“文字层”：标题变成主图的一部分，而不是只放在角落。',
    composition: 'type',
  },
  {
    id: 'neon-wave',
    title: 'Neon Gradient Wave',
    source: 'ChatbotsPlace Gallery',
    url: 'https://chatbotsplace.com/gallery/image/neon-gradient-wave-poster-abstract-dots-on-black',
    mood: '科技霓虹',
    palette: ['#04f7ff', '#ff36d9', '#ffe66d', '#050505'],
    keywords: ['黑底', '发光点阵', '波形', '未来感'],
    generatorNotes: '适合做音乐、派对、科技活动模板：黑底、彩色点、波形或流动动画导出。',
    composition: 'wave',
  },
  {
    id: 'generative-type',
    title: 'Generative Typography',
    source: 'Ze Wang',
    url: 'https://zewang.info/Generative-Typography',
    mood: '字体实验',
    palette: ['#f7f7f0', '#101010', '#d8ff3e'],
    keywords: ['规则生成', '字形变形', '版式主导', '参数化'],
    generatorNotes: '适合把参数可视化：网格尺寸、Gamma、阈值可以成为海报下方的数据铭牌。',
    composition: 'grid',
  },
];

const styleMap: Record<PosterReference['composition'], string> = {
  portrait: 'poster-portrait',
  split: 'poster-split',
  type: 'poster-type',
  wave: 'poster-wave',
  riso: 'poster-riso',
  grid: 'poster-grid',
};

const PosterVisual: React.FC<{ item: PosterReference; featured?: boolean }> = ({ item, featured = false }) => {
  const [a, b, c, d] = item.palette;

  return (
    <div
      className={`relative overflow-hidden border border-white/15 bg-[#080808] ${featured ? 'aspect-[4/5]' : 'aspect-[3/4]'}`}
      style={{
        ['--p-a' as string]: a,
        ['--p-b' as string]: b,
        ['--p-c' as string]: c,
        ['--p-d' as string]: d || '#111111',
      }}
    >
      <div className={`absolute inset-0 ${styleMap[item.composition]}`} />
      <div className="absolute inset-x-4 top-4 flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-white/70">
        <span>{item.mood}</span>
        <span>{item.id.slice(0, 4)}</span>
      </div>
      <div className="absolute inset-x-4 bottom-4">
        <div className={`${featured ? 'text-5xl sm:text-6xl' : 'text-2xl'} font-[800] leading-[0.88] text-white mix-blend-difference`}>
          DOT<br />POSTER
        </div>
        <div className="mt-3 h-px w-full bg-white/40" />
        <div className="mt-3 flex justify-between text-[8px] uppercase tracking-[0.16em] text-white/65">
          <span>matrix</span>
          <span>archive</span>
        </div>
      </div>
    </div>
  );
};

const PosterInspiration: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<PosterMood>('全部');
  const [selectedId, setSelectedId] = useState(references[0].id);

  const filteredReferences = useMemo(() => {
    return activeFilter === '全部'
      ? references
      : references.filter((item) => item.mood === activeFilter);
  }, [activeFilter]);

  const selected = references.find((item) => item.id === selectedId) || filteredReferences[0] || references[0];

  return (
    <div className="poster-inspiration min-h-screen bg-[#0b0b09] text-[#f6f1e7]">
      <style>{`
        .poster-inspiration {
          font-family: "SF Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace;
          background:
            linear-gradient(90deg, rgba(246,241,231,0.05) 1px, transparent 1px),
            linear-gradient(180deg, rgba(246,241,231,0.04) 1px, transparent 1px),
            radial-gradient(circle at 20% 0%, rgba(255,210,74,0.14), transparent 28%),
            radial-gradient(circle at 86% 18%, rgba(0,183,194,0.12), transparent 24%),
            #0b0b09;
          background-size: 48px 48px, 48px 48px, auto, auto, auto;
        }
        .poster-inspiration::before {
          content: "";
          position: fixed;
          inset: 0;
          pointer-events: none;
          opacity: .28;
          background-image: radial-gradient(rgba(246,241,231,.45) .55px, transparent .55px);
          background-size: 5px 5px;
          mix-blend-mode: overlay;
        }
        .poster-portrait {
          background:
            radial-gradient(circle at 50% 32%, var(--p-b) 0 9%, transparent 9.5%),
            radial-gradient(circle at 42% 28%, var(--p-b) 0 5%, transparent 5.5%),
            radial-gradient(circle at 58% 28%, var(--p-b) 0 5%, transparent 5.5%),
            radial-gradient(circle at 50% 50%, var(--p-b) 0 22%, transparent 22.5%),
            radial-gradient(circle, var(--p-b) 1.4px, transparent 1.6px),
            var(--p-a);
          background-size: auto, auto, auto, auto, 13px 13px, auto;
          filter: contrast(1.25);
        }
        .poster-split {
          background:
            radial-gradient(circle, rgba(255,255,255,.86) 1.2px, transparent 1.6px),
            linear-gradient(135deg, var(--p-a), var(--p-b) 42%, var(--p-c) 72%, var(--p-d));
          background-size: 11px 11px, auto;
        }
        .poster-riso {
          background:
            radial-gradient(circle at 34% 44%, color-mix(in srgb, var(--p-a) 86%, transparent) 0 21%, transparent 21.5%),
            radial-gradient(circle at 58% 38%, color-mix(in srgb, var(--p-b) 76%, transparent) 0 24%, transparent 24.5%),
            repeating-linear-gradient(-12deg, transparent 0 13px, rgba(0,0,0,.08) 13px 15px),
            var(--p-c);
          background-blend-mode: multiply, multiply, normal, normal;
        }
        .poster-type {
          background:
            linear-gradient(90deg, transparent 0 8%, var(--p-a) 8% 28%, transparent 28% 36%, var(--p-b) 36% 56%, transparent 56% 64%, var(--p-c) 64% 84%, transparent 84%),
            radial-gradient(circle, rgba(255,255,255,.7) 1px, transparent 1.5px),
            var(--p-d);
          background-size: auto, 10px 10px, auto;
        }
        .poster-wave {
          background:
            radial-gradient(ellipse at 50% 50%, transparent 0 21%, rgba(255,255,255,.2) 21.2% 21.8%, transparent 22%),
            radial-gradient(circle, var(--p-a) 1.2px, transparent 1.8px),
            linear-gradient(120deg, var(--p-d), #151515 34%, var(--p-b));
          background-size: auto, 10px 10px, auto;
          box-shadow: inset 0 0 90px rgba(4,247,255,.18);
        }
        .poster-grid {
          background:
            linear-gradient(90deg, rgba(0,0,0,.18) 1px, transparent 1px),
            linear-gradient(180deg, rgba(0,0,0,.18) 1px, transparent 1px),
            radial-gradient(circle at 72% 28%, var(--p-c) 0 13%, transparent 13.4%),
            var(--p-a);
          background-size: 26px 26px, 26px 26px, auto, auto;
        }
      `}</style>

      <header className="sticky top-0 z-40 border-b border-[#f6f1e7]/15 bg-[#0b0b09]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <button
            onClick={() => navigate('/')}
            className="flex h-10 w-10 items-center justify-center border border-[#f6f1e7]/20 text-[#f6f1e7]/80 transition hover:bg-[#f6f1e7] hover:text-black"
            title="返回首页"
          >
            <ArrowLeft weight="bold" className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] uppercase tracking-[0.28em] text-[#f6f1e7]/45">poster inspiration system</p>
            <h1 className="mt-1 truncate text-lg font-[800] uppercase tracking-wide sm:text-2xl">点阵海报灵感库</h1>
          </div>
          <button
            onClick={() => navigate('/app')}
            className="hidden items-center gap-2 border border-[#f6f1e7]/20 px-4 py-3 text-[10px] uppercase tracking-[0.18em] text-[#f6f1e7]/75 transition hover:bg-[#f6f1e7] hover:text-black sm:flex"
          >
            <SquaresFour weight="fill" className="h-4 w-4" />
            去生成
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        <section className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,1.05fr)]">
          <div className="flex min-h-[540px] flex-col justify-between border border-[#f6f1e7]/15 bg-[#11110f]/78 p-5 sm:p-7">
            <div>
              <div className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#f6f1e7]/55">
                <Lightning weight="fill" className="h-4 w-4 text-[#ffd24a]" />
                先选气质，再反推参数
              </div>
              <h2 className="max-w-3xl text-5xl font-[800] uppercase leading-[0.9] tracking-normal text-[#f6f1e7] sm:text-7xl lg:text-8xl">
                Build a poster before building controls.
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-7 text-[#f6f1e7]/62">
                这个页面把参考图拆成可执行的设计语言：点大小、颜色数量、标题层级、纸张质感、输出场景。它不是收藏夹，而是给点阵生成器用的模板板。
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                ['06', '参考方向'],
                ['05', '风格筛选'],
                ['03', '可落地模板'],
              ].map(([value, label]) => (
                <div key={label} className="border border-[#f6f1e7]/12 bg-black/20 p-4">
                  <div className="text-3xl font-[800] leading-none">{value}</div>
                  <div className="mt-2 text-[9px] uppercase tracking-[0.2em] text-[#f6f1e7]/45">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-[minmax(220px,0.78fr)_minmax(0,1fr)]">
            <PosterVisual item={selected} featured />
            <div className="flex flex-col border border-[#f6f1e7]/15 bg-[#f6f1e7] p-5 text-[#11110f]">
              <div className="flex items-center justify-between gap-3">
                <span className="border border-black/20 px-3 py-1.5 text-[9px] uppercase tracking-[0.18em]">{selected.mood}</span>
                <div className="flex gap-1.5">
                  {selected.palette.map((color) => (
                    <span key={color} className="h-5 w-5 border border-black/20" style={{ background: color }} />
                  ))}
                </div>
              </div>
              <h3 className="mt-6 text-3xl font-[800] uppercase leading-none">{selected.title}</h3>
              <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-black/45">{selected.source}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {selected.keywords.map((keyword) => (
                  <span key={keyword} className="border border-black/15 px-2.5 py-1.5 text-[10px] text-black/70">
                    {keyword}
                  </span>
                ))}
              </div>
              <p className="mt-6 text-sm leading-7 text-black/68">{selected.generatorNotes}</p>
              <div className="mt-auto grid gap-2 pt-8">
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-black px-4 py-3 text-[10px] uppercase tracking-[0.18em] text-white transition hover:bg-[#303030]"
                >
                  <ArrowSquareOut weight="bold" className="h-4 w-4" />
                  打开来源
                </a>
                <button
                  onClick={() => navigate('/app')}
                  className="flex items-center justify-center gap-2 border border-black/20 px-4 py-3 text-[10px] uppercase tracking-[0.18em] transition hover:bg-black hover:text-white"
                >
                  <DownloadSimple weight="bold" className="h-4 w-4" />
                  用这个方向生成
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 border-y border-[#f6f1e7]/15 py-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            <div className="flex shrink-0 items-center gap-2 pr-2 text-[10px] uppercase tracking-[0.2em] text-[#f6f1e7]/48">
              <FunnelSimple weight="bold" className="h-4 w-4" />
              filter
            </div>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`shrink-0 border px-4 py-2.5 text-[10px] uppercase tracking-[0.16em] transition ${
                  activeFilter === filter
                    ? 'border-[#f6f1e7] bg-[#f6f1e7] text-black'
                    : 'border-[#f6f1e7]/18 text-[#f6f1e7]/62 hover:border-[#f6f1e7]/45 hover:text-[#f6f1e7]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredReferences.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={`group text-left transition ${selected.id === item.id ? 'opacity-100' : 'opacity-78 hover:opacity-100'}`}
            >
              <PosterVisual item={item} />
              <div className={`border-x border-b p-4 transition ${selected.id === item.id ? 'border-[#f6f1e7]/55 bg-[#f6f1e7]/8' : 'border-[#f6f1e7]/15 bg-black/10 group-hover:border-[#f6f1e7]/35'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-[800] uppercase leading-tight">{item.title}</h3>
                    <p className="mt-2 text-[9px] uppercase tracking-[0.18em] text-[#f6f1e7]/45">{item.source}</p>
                  </div>
                  {item.composition === 'split' || item.composition === 'riso' ? (
                    <Palette weight="fill" className="mt-1 h-5 w-5 text-[#ffd24a]" />
                  ) : item.composition === 'grid' || item.composition === 'type' ? (
                    <GridFour weight="fill" className="mt-1 h-5 w-5 text-[#00b7c2]" />
                  ) : (
                    <Circle weight="fill" className="mt-1 h-5 w-5 text-[#ff4057]" />
                  )}
                </div>
              </div>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
};

export default PosterInspiration;
