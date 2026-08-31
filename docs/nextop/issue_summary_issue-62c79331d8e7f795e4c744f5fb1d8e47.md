# Issue Summary: 给这个拼图游戏做一个landingpage

## 处理结果

已为现有名画交换拼图游戏补充 landing page。页面位于 `public/puzzle.html`，打开后会先进入带品牌、卖点、游戏入口和真实画作预览的首屏，再向下进入原有拼图游戏。

## 主要改动

- 在 `public/puzzle.html` 增加 landing 首屏：
  - 使用游戏内真实公有领域名画素材做主视觉。
  - 增加「开始拼图」和「查看画作」锚点入口。
  - 增加 6 幅画作、3 档难度、免安装等游戏亮点信息。
  - 保留并下移原有拼图游戏区域，游戏逻辑未改动。
- 在 `components/Home.tsx` 的工具列表增加「名画交换拼图」入口。
  - 点击该卡片会直接跳转到 `/puzzle.html`。

## 验证

- 已运行 `npm run build`，构建通过。
- 已启动本地 Vite 服务并检查：
  - `http://127.0.0.1:3000/puzzle.html` 返回 `200 OK`。
  - `http://127.0.0.1:3000/puzzle-art/la-grande-jatte.jpg` 返回 `200 OK`。

## 备注

- 构建时 Vite 仍提示 `/index.css` 不存在，以及产物 chunk 大小超过 500 kB；这些是当前项目状态下的既有构建警告，本次未做无关调整。
- 当前环境未安装 Playwright，未生成自动化浏览器截图。
