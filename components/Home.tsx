import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SquaresFour, ArrowRight, Sparkle, Heart, GameController, PaintBrush, PuzzlePiece } from '@phosphor-icons/react';
import logoImage from '@/services/logo.png';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  path: string;
}

const Home: React.FC = () => {
  const navigate = useNavigate();

  const tools: Tool[] = [
    {
      id: 'dot-matrix',
      name: '点阵生成器',
      description: '将图片和视频转换为点阵艺术效果',
      icon: <SquaresFour weight="fill" className="w-8 h-8" />,
      path: '/app',
    },
    {
      id: 'image-generator',
      name: 'AI 图片生成器',
      description: '使用 AI 根据文本提示生成图片',
      icon: <Sparkle weight="fill" className="w-8 h-8" />,
      path: '/generate',
    },
    {
      id: 'child-art-analysis',
      name: '儿童画作心理分析',
      description: '识别儿童画作并进行专业的心理分析',
      icon: <Heart weight="fill" className="w-8 h-8" />,
      path: '/child-art',
    },
    {
      id: 'ai-game-resources',
      name: 'AI 游戏资源雷达',
      description: '呈现今日 AI 游戏开发工具、资讯与风险提醒',
      icon: <GameController weight="fill" className="w-8 h-8" />,
      path: '/ai-game-resources',
    },
    {
      id: 'gallery-swap-puzzle',
      name: '名画交换拼图',
      description: '用交换格子的方式复原公有领域名画',
      icon: <PuzzlePiece weight="fill" className="w-8 h-8" />,
      path: '/puzzle.html',
    },
    {
      id: 'visual-toolbox-prototype',
      name: '视觉工具箱原型',
      description: '预览 AI 点阵、半调、字符画、像素和导出工作流',
      icon: <PaintBrush weight="fill" className="w-8 h-8" />,
      path: '/prototype',
    },
    // 可以在这里添加更多工具
  ];

  const handleToolClick = (tool: Tool) => {
    if (tool.path.endsWith('.html')) {
      window.location.href = tool.path;
      return;
    }
    navigate(tool.path);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/10 sticky top-0 z-50 bg-black/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={logoImage} 
                alt="Dot Matrix Logo"
                className="w-12 h-12 object-contain opacity-90"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <h1 className="text-3xl font-display font-[800] text-white tracking-wide leading-none flex gap-2">
                DOT<span className="text-white/50">MATRIX</span>
              </h1>
            </div>
          </div>
          
          <p className="text-[10px] uppercase tracking-[0.2em] leading-relaxed text-white/50 mt-4">
            VISUAL SYNTHESIS ENGINE · 创意工具集合
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h2 className="text-2xl font-[800] text-white tracking-wide mb-4">
            工具列表
          </h2>
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
            选择工具开始创作
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((tool) => (
            <div
              key={tool.id}
              onClick={() => handleToolClick(tool)}
              className="group relative bg-black border border-white/10 hover:border-white/30 transition-all cursor-pointer"
              style={{ borderWidth: '0.5px' }}
            >
              <div className="p-6 flex flex-col gap-4">
                {/* Icon */}
                <div className="text-white/50 group-hover:text-white transition-colors">
                  {tool.icon}
                </div>
                
                {/* Content */}
                <div>
                  <h3 className="text-lg font-[800] text-white tracking-wide mb-2">
                    {tool.name}
                  </h3>
                  <p className="text-[10px] uppercase tracking-wider text-white/50 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
                
                {/* Action */}
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/50 group-hover:text-white transition-colors mt-auto">
                  开始使用
                  <ArrowRight weight="bold" className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State - 如果工具列表为空 */}
        {tools.length === 0 && (
          <div className="flex items-center justify-center min-h-[40vh]">
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                暂无可用工具
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
