import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowSquareOut,
  Brain,
  Cube,
  GameController,
  ImageSquare,
  Lightning,
  Megaphone,
  ShieldWarning,
  Sparkle,
  Stack,
  Waveform,
} from '@phosphor-icons/react';

interface Resource {
  title: string;
  tag: string;
  summary: string;
  href: string;
  status: string;
}

interface WorkflowItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const featuredResources: Resource[] = [
  {
    title: 'Unity AI',
    tag: 'EDITOR',
    summary: '编辑器内的项目上下文助手、资产生成器和 Sentis 运行时模型入口，适合 Unity 原型和工作流提速。',
    href: 'https://unity.com/sentis',
    status: 'Beta / Unity 6.3+',
  },
  {
    title: 'Unity AI Docs',
    tag: 'DOCS',
    summary: '官方文档把 AI 能力拆成 Assistant、Generators、Sentis，适合快速确认功能边界和接入方式。',
    href: 'https://docs.unity.com/ai/ai-overview',
    status: '最近更新',
  },
  {
    title: 'Inworld AI NPC',
    tag: 'NPC',
    summary: '面向动态对话、角色感知、记忆和任务互动，适合剧情游戏、模拟经营和开放世界 Demo。',
    href: 'https://inworld.ai/ai-npc-development',
    status: '可试用',
  },
  {
    title: 'Meshy 3D Assets',
    tag: '3D',
    summary: 'Text-to-3D 与 image-to-3D 资产生成，可用于道具、环境物件和快速灰盒替换。',
    href: 'https://www.meshy.ai/blog/best-ai-tools-for-3d-game-assets',
    status: '2026 对比',
  },
  {
    title: 'AI Game Prototyping Tools',
    tag: 'PROTO',
    summary: '整理从自然语言生成 playable prototype、sprites、代码、关卡和 NPC 行为的工具。',
    href: 'https://gamedevaihub.com/ai-game-prototyping-tools/',
    status: '今日抓取',
  },
  {
    title: 'TECHSY Asset Generators',
    tag: 'ASSET',
    summary: '偏实测的 AI 游戏资产生成器清单，适合筛选 2D/3D 美术工具。',
    href: 'https://techsy.io/en/blog/best-ai-game-asset-generators',
    status: '今日发布',
  },
];

const workflowItems: WorkflowItem[] = [
  {
    title: '代码与编辑器',
    description: 'Unity AI、Copilot、Cursor、Codex 类工具，用于脚本、场景整理、调试和重复操作。',
    icon: <Stack weight="fill" className="w-6 h-6" />,
  },
  {
    title: '2D 与概念图',
    description: 'Scenario、Recraft、FLUX/SDXL 工作流，用于角色草图、UI icon、环境气氛图。',
    icon: <ImageSquare weight="fill" className="w-6 h-6" />,
  },
  {
    title: '3D 资产',
    description: 'Meshy、Luma Genie、Tripo、Cube 3D，用于快速生成道具和低保真可迭代资产。',
    icon: <Cube weight="fill" className="w-6 h-6" />,
  },
  {
    title: 'NPC 与叙事',
    description: 'Inworld、Convai、LLM + RAG，可做角色记忆、动态任务和非线性对话。',
    icon: <Brain weight="fill" className="w-6 h-6" />,
  },
  {
    title: '音频与配音',
    description: 'ElevenLabs、Soundly、AIVA、Suno/Udio，可做占位音效、旁白和氛围音乐。',
    icon: <Waveform weight="fill" className="w-6 h-6" />,
  },
  {
    title: '发布前审查',
    description: '记录来源、保留人工复核、检查商用授权和平台 AI 生成内容披露要求。',
    icon: <ShieldWarning weight="fill" className="w-6 h-6" />,
  },
];

const AIGameResources: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] text-white overflow-hidden">
      <div className="pointer-events-none fixed inset-0 opacity-60">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute left-0 top-0 h-full w-px bg-cyan-300/40" />
        <div className="absolute right-[18%] top-0 h-full w-px bg-lime-300/20" />
      </div>

      <header className="relative z-10 border-b border-white/10 bg-black/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-5 flex items-center justify-between gap-4">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center w-10 h-10 border border-white/15 text-white/65 hover:text-black hover:bg-white transition-colors"
            aria-label="返回首页"
            title="返回首页"
          >
            <ArrowLeft weight="bold" className="w-5 h-5" />
          </button>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">AI GAME INTEL</p>
            <p className="text-xs text-white/70 mt-1">2026-06-02 · 今日资源整理</p>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 py-10 md:py-14">
        <section className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-10 items-stretch min-h-[520px]">
          <div className="flex flex-col justify-between border-l border-white/15 pl-5 md:pl-8 py-2">
            <div>
              <div className="inline-flex items-center gap-2 border border-cyan-300/35 text-cyan-100 bg-cyan-300/10 px-3 py-2 text-[10px] uppercase tracking-[0.18em]">
                <Lightning weight="fill" className="w-4 h-4" />
                Resource Radar
              </div>
              <h1 className="mt-8 text-5xl md:text-7xl lg:text-8xl font-[800] leading-[0.95] tracking-normal">
                今日 AI
                <span className="block text-white/45">游戏资源</span>
              </h1>
              <p className="mt-7 max-w-2xl text-sm md:text-base leading-8 text-white/64">
                面向独立开发者和小团队的高密度情报页：把编辑器 AI、资产生成、NPC、音频、原型工具和商业风险放到同一个决策面板里。
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 border border-white/12 divide-x divide-white/12">
              <div className="p-4">
                <p className="text-3xl font-[800]">06</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/45">重点资源</p>
              </div>
              <div className="p-4">
                <p className="text-3xl font-[800]">05</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/45">工作流模块</p>
              </div>
              <div className="p-4">
                <p className="text-3xl font-[800]">01</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/45">发布风险</p>
              </div>
            </div>
          </div>

          <div className="relative border border-white/12 bg-white/[0.035] p-5 md:p-6 flex flex-col justify-between">
            <div className="absolute -top-px -left-px h-12 w-12 border-t border-l border-lime-300" />
            <div className="absolute -bottom-px -right-px h-12 w-12 border-b border-r border-cyan-300" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-white/45">Today's Stack</p>
              <div className="mt-6 space-y-4">
                {['Unity AI', 'Meshy', 'Inworld', 'Image Model', 'Code Agent'].map((item, index) => (
                  <div key={item} className="flex items-center gap-4">
                    <span className="w-8 text-xs text-white/35">0{index + 1}</span>
                    <div className="h-px flex-1 bg-white/12" />
                    <span className="text-sm md:text-base font-[800]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-10 border border-amber-300/25 bg-amber-300/10 p-4">
              <div className="flex items-start gap-3">
                <ShieldWarning weight="fill" className="w-6 h-6 text-amber-200 flex-shrink-0" />
                <p className="text-xs leading-6 text-amber-50/80">
                  商业项目建议把 AI 生成内容用于概念、占位和迭代。最终入包前要人工复核、记录来源、确认授权，并处理平台披露。
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-lime-200/70">Priority Links</p>
              <h2 className="mt-2 text-2xl md:text-3xl font-[800]">今日优先打开</h2>
            </div>
            <p className="text-xs text-white/45 max-w-md leading-6">
              资源链接会在新标签页打开，适合边浏览边加入自己的游戏开发工具链。
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {featuredResources.map((resource) => (
              <a
                key={resource.title}
                href={resource.href}
                target="_blank"
                rel="noreferrer"
                className="group min-h-[230px] border border-white/12 bg-black/70 hover:bg-white hover:text-black transition-colors p-5 flex flex-col"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-cyan-200 group-hover:text-black/55">
                    {resource.tag}
                  </span>
                  <ArrowSquareOut weight="bold" className="w-5 h-5 text-white/45 group-hover:text-black" />
                </div>
                <h3 className="mt-7 text-xl font-[800] leading-tight">{resource.title}</h3>
                <p className="mt-4 text-xs leading-6 text-white/58 group-hover:text-black/68 flex-1">
                  {resource.summary}
                </p>
                <div className="mt-6 pt-4 border-t border-white/12 group-hover:border-black/15 text-[10px] uppercase tracking-[0.18em] text-white/40 group-hover:text-black/45">
                  {resource.status}
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-14 grid lg:grid-cols-[0.72fr_1.28fr] gap-6">
          <div className="border border-white/12 bg-lime-200 text-black p-6 md:p-8">
            <Megaphone weight="fill" className="w-9 h-9" />
            <h2 className="mt-8 text-3xl md:text-4xl font-[800] leading-tight">建议组合</h2>
            <p className="mt-5 text-sm leading-7 text-black/70">
              独立游戏或快速 Demo：Unity AI + Meshy + Inworld + 图像生成工具 + 代码助手。先追求可玩闭环，再替换最终资产。
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {workflowItems.map((item) => (
              <div key={item.title} className="border border-white/12 bg-white/[0.035] p-5">
                <div className="text-cyan-100">{item.icon}</div>
                <h3 className="mt-5 text-base font-[800]">{item.title}</h3>
                <p className="mt-3 text-xs leading-6 text-white/55">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 mb-4 border-y border-white/12 py-6 flex flex-col md:flex-row md:items-center gap-5 md:justify-between">
          <div className="flex items-center gap-3">
            <GameController weight="fill" className="w-6 h-6 text-cyan-100" />
            <p className="text-sm font-[800]">下一步：选一个小玩法，把资源限定在“能生成可玩原型”的工具内。</p>
          </div>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/45">
            <Sparkle weight="fill" className="w-4 h-4" />
            Curated for AI game dev
          </div>
        </section>
      </main>
    </div>
  );
};

export default AIGameResources;
