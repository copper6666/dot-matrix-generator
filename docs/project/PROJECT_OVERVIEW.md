# Dot Matrix Generator 项目说明文档

## 1. 项目概述

Dot Matrix Generator 是一个基于 React、TypeScript 和 Vite 构建的创意工具集合。项目最核心的功能是把图片或视频实时转换成点阵艺术、半调网点等视觉效果，同时扩展了 AI 图片生成、儿童画作心理分析和 AI 游戏开发资源整理等工具页面。

项目整体是一个前端单页应用，通过 React Router 提供多个工具入口。用户进入首页后，可以选择不同工具进行创作、分析或浏览资源。

## 2. 核心功能

### 2.1 点阵生成器

路径：`/app`

点阵生成器是项目的主功能。用户可以上传图片或视频，并在画布中实时生成点阵视觉效果。

主要能力包括：

- 支持图片和视频素材输入
- 实时渲染点阵 / 半调网点效果
- 支持圆点和方块两种点阵形状
- 支持单色模式和原图颜色模式
- 可调整网格大小、点大小、最小点大小
- 可调整亮度、对比度、Gamma、阈值和平滑度
- 支持背景色和透明背景设置
- 支持导出 PNG 图片
- 支持录制 WebM 视频
- 支持生成带品牌信息的分享海报

核心文件：

- `components/DotMatrixEditor.tsx`
- `components/Visualizer.tsx`
- `components/ControlPanel.tsx`
- `utils/posterGenerator.ts`

### 2.2 AI 图片生成器

路径：`/generate`

AI 图片生成器允许用户输入文本提示词，并通过 Google Gemini 图像生成模型生成图片。

主要能力包括：

- 输入 Prompt 生成图片
- 显示生成中的加载状态
- 显示 API 错误和配额错误提示
- 支持上传本地图片预览
- 支持将结果绘制到 Canvas 并下载 PNG

核心文件：

- `components/ImageGenerator.tsx`
- `services/imageGenerationService.ts`

### 2.3 儿童画作心理分析

路径：`/child-art`

儿童画作心理分析工具用于上传儿童画作，并结合可选的年龄、性别信息，通过 Gemini 视觉模型生成结构化分析结果。

分析内容包括：

- 画作内容描述
- 主要元素识别
- 主要颜色和颜色情绪分析
- 构图、大小和位置分析
- 可能表达的情绪
- 性格特征参考
- 潜在关注点
- 孩子的优势和长处
- 给家长的建议
- 年龄发展特征判断
- 总体评价

该功能的输出应作为参考工具使用，不能替代专业心理咨询。

核心文件：

- `components/ChildArtAnalyzer.tsx`
- `services/childArtAnalysisService.ts`

### 2.4 AI 游戏资源雷达

路径：`/ai-game-resources`

这是一个静态资源整理页面，用于展示 AI 游戏开发相关工具、资讯和风险提醒。

页面内容包括：

- Unity AI、Meshy、Inworld 等工具入口
- AI 游戏开发工作流模块
- 2D、3D、NPC、音频、代码助手等资源分类
- 商业项目使用 AI 生成内容时的授权和披露提醒

核心文件：

- `components/AIGameResources.tsx`

## 3. 页面路由

项目路由集中定义在 `App.tsx`。

| 路径 | 页面 | 功能 |
| --- | --- | --- |
| `/` | `Home` | 工具首页 |
| `/app` | `DotMatrixEditor` | 点阵生成器 |
| `/generate` | `ImageGenerator` | AI 图片生成器 |
| `/child-art` | `ChildArtAnalyzer` | 儿童画作心理分析 |
| `/ai-game-resources` | `AIGameResources` | AI 游戏资源雷达 |

未知路径会自动重定向到首页。

## 4. 技术栈

### 前端框架

- React
- TypeScript
- Vite

### 路由

- React Router DOM

### 图标

- Phosphor Icons
- Lucide React

### AI 能力

- Google Gemini API
- `@google/genai`

### 登录与认证

- Firebase Authentication

### 部署

- Vercel

## 5. 项目结构

```text
.
├── App.tsx                         # 应用路由入口
├── index.tsx                       # React 挂载入口和错误边界
├── constants.ts                    # 点阵默认配置和预设
├── types.ts                        # TypeScript 类型定义
├── vite.config.ts                  # Vite 配置
├── vercel.json                     # Vercel 部署配置
├── components/
│   ├── Home.tsx                    # 首页工具列表
│   ├── DotMatrixEditor.tsx         # 点阵生成器主页面
│   ├── Visualizer.tsx              # 点阵 Canvas 渲染器
│   ├── ControlPanel.tsx            # 点阵参数控制面板
│   ├── ImageGenerator.tsx          # AI 图片生成器
│   ├── ChildArtAnalyzer.tsx        # 儿童画作分析页面
│   ├── AIGameResources.tsx         # AI 游戏资源页面
│   ├── Login.tsx                   # 登录组件
│   └── AuthContext.tsx             # 认证上下文
├── services/
│   ├── imageGenerationService.ts   # AI 图片生成服务
│   ├── childArtAnalysisService.ts  # 儿童画作分析服务
│   ├── geminiService.ts            # Gemini 生成点阵配置服务
│   ├── firebaseConfig.ts           # Firebase 初始化配置
│   └── authService.ts              # Firebase 登录服务
├── utils/
│   ├── posterGenerator.ts          # 分享海报生成
│   └── lottieExport.ts             # Lottie JSON 生成工具
└── README.md                       # 原始运行说明
```

## 6. 本地运行

### 6.1 安装依赖

```bash
npm install
```

### 6.2 配置环境变量

在项目根目录创建 `.env.local` 文件，并根据需要配置：

```env
GEMINI_API_KEY=your_gemini_api_key

VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

### 6.3 启动开发服务器

```bash
npm run dev
```

默认端口是 `3000`，启动后访问：

```text
http://localhost:3000
```

### 6.4 构建生产版本

```bash
npm run build
```

构建产物会输出到 `dist/` 目录。

## 7. 点阵渲染逻辑说明

点阵渲染主要由 `Visualizer.tsx` 完成。

基本流程：

1. 读取上传的图片或视频作为源素材
2. 根据画布大小和配置计算网格行列数
3. 将源素材绘制到离屏 Canvas
4. 读取每个网格点对应的像素颜色
5. 根据亮度、对比度、Gamma、阈值等参数计算点大小
6. 根据配置绘制圆点或方块
7. 如果输入是视频，则通过 `requestAnimationFrame` 持续刷新

为了提高性能，渲染器使用了亮度处理查找表，减少逐像素计算成本。在单色模式下，还会批量构建路径后一次性填充，减少 Canvas API 调用次数。

## 8. AI 服务说明

项目中 AI 相关能力主要依赖 Google Gemini API。

### 图片生成

`imageGenerationService.ts` 调用 Gemini 图像模型，根据文本提示词生成图片，并返回 base64 图片数据。

### 儿童画分析

`childArtAnalysisService.ts` 调用 Gemini 多模态模型，将上传图片和分析提示词一起发送给模型，并要求模型返回结构化 JSON。

### 点阵配置生成

`geminiService.ts` 包含根据自然语言生成点阵配置的能力，不过当前项目中没有明显看到这个服务被页面实际调用。

## 9. 认证功能说明

项目包含 Firebase Authentication 相关代码：

- `firebaseConfig.ts` 负责读取环境变量并初始化 Firebase
- `authService.ts` 提供邮箱链接登录、登出、认证状态监听等方法
- `AuthContext.tsx` 提供全局认证状态
- `Login.tsx` 提供登录界面

不过当前主路由中没有包裹 `AuthProvider`，也没有看到登录页被实际接入路由。因此认证能力更像是已经写好但尚未完整接入的功能。

## 10. 已发现的注意事项

### 10.1 API Key 存在硬编码风险

项目中部分 Gemini API Key 直接写在源码里。这会带来明显安全风险：

- Key 可能被提交到代码仓库
- 部署后可能暴露给前端用户
- 配额可能被他人滥用

建议统一改为环境变量，并考虑通过后端代理调用 AI API。

### 10.2 README 与实际登录能力不完全一致

README 中提到支持 Google 登录，但当前 `Login.tsx` 主要实现的是邮箱链接登录，没有看到 Google 登录按钮和对应调用逻辑。

### 10.3 AI 调用在前端直接执行

Gemini API 调用目前在前端服务文件中直接执行。对于正式项目，更推荐改成后端 API：

- 前端只发送请求到自己的服务端
- 服务端读取私密 API Key
- 服务端负责鉴权、限流、日志和错误处理

### 10.4 儿童画心理分析需要免责声明

儿童画分析属于敏感场景。页面已经在提示词中要求避免过度解读，但产品层面仍建议明确展示免责声明：

- 分析仅供参考
- 不能替代专业心理咨询
- 如果家长担忧孩子心理状态，应咨询专业人士

## 11. 后续优化建议

- 把 Gemini API Key 全部迁移到环境变量或后端服务
- 完整接入 Firebase 登录流程
- 为点阵配置生成能力增加入口，例如“AI 生成风格”
- 增加导出 Lottie 的 UI，当前已有 `lottieExport.ts` 工具但未明显接入
- 给点阵生成器增加预设管理和用户自定义保存
- 给 AI 图片生成器增加尺寸、风格、负面提示词等参数
- 给儿童画分析页面增加更明确的免责声明和风险提示
- 增加基础测试，覆盖核心工具函数和关键渲染参数

## 12. 总结

这个项目目前已经具备比较完整的创意工具雏形。点阵生成器是核心亮点，Canvas 渲染能力比较完整，并支持图片、视频和导出。AI 图片生成和儿童画分析扩展了项目的使用场景，但还需要解决 API Key 安全、认证接入和敏感场景提示等问题，才能更适合正式上线。
