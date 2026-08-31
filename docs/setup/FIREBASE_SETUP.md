# Firebase 配置指南

## 快速开始

### 步骤 1: 创建 Firebase 项目

1. 访问 [Firebase Console](https://console.firebase.google.com/)
2. 点击"添加项目"或选择现有项目
3. 按照向导完成项目创建

### 步骤 2: 获取 Web 应用配置

1. 在 Firebase Console 中，点击项目设置（齿轮图标）
2. 滚动到"您的应用"部分
3. 如果没有 Web 应用，点击"添加应用" > Web（</>图标）
4. 注册应用（可以跳过 Firebase Hosting 设置）
5. 复制显示的配置信息

配置信息格式如下：
```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### 步骤 3: 创建环境变量文件

1. 在项目根目录创建 `.env.local` 文件
2. 复制 `.env.local.example` 的内容到 `.env.local`
3. 将 Firebase 配置信息填入对应的环境变量：

```env
# Gemini API Key (如果已配置)
GEMINI_API_KEY=your_gemini_api_key_here

# Firebase Configuration
VITE_FIREBASE_API_KEY=AIza...（从firebaseConfig.apiKey复制）
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com（从firebaseConfig.authDomain复制）
VITE_FIREBASE_PROJECT_ID=your-project-id（从firebaseConfig.projectId复制）
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com（从firebaseConfig.storageBucket复制）
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789（从firebaseConfig.messagingSenderId复制）
VITE_FIREBASE_APP_ID=1:123456789:web:abc123（从firebaseConfig.appId复制）
```

### 步骤 4: 启用 Authentication

1. 在 Firebase Console 中，点击左侧菜单的"Authentication"
2. 点击"开始使用"
3. 进入"登录方法"标签页
4. 启用以下登录方式：

   **Google 登录：**
   - 点击"Google"
   - 点击"启用"
   - 选择项目支持邮箱
   - 点击"保存"

   **邮箱/密码登录（用于邮箱验证码）：**
   - 点击"邮箱/密码"
   - 点击"启用"
   - **重要：** 选择"Email link (passwordless sign-in)"选项
   - 点击"保存"

### 步骤 5: 配置授权域名

1. 在 Authentication > Settings > Authorized domains
2. 确保以下域名已添加：
   - `localhost`（开发环境）
   - 您的生产域名（如果已部署）

### 步骤 6: 重启开发服务器

```bash
# 停止当前服务器（Ctrl+C）
npm run dev
```

## 验证配置

配置完成后，您应该能够：

1. ✅ 看到登录界面（而不是错误提示）
2. ✅ 点击"使用Google账号登录"按钮
3. ✅ 输入邮箱并发送验证码

## 常见问题

### Q: 为什么需要 `.env.local` 而不是 `.env`？

A: `.env.local` 文件通常被 `.gitignore` 忽略，可以安全地存储敏感信息。Vite 会自动加载 `.env.local` 文件。

### Q: 环境变量没有生效？

A: 
1. 确保所有变量都以 `VITE_` 开头
2. 确保文件名为 `.env.local`（不是 `.env.local.txt`）
3. 重启开发服务器

### Q: 如何检查环境变量是否正确加载？

A: 在浏览器控制台运行：
```javascript
console.log(import.meta.env.VITE_FIREBASE_API_KEY)
```
如果显示 `undefined`，说明环境变量未正确加载。

## 安全提示

⚠️ **重要：** 
- 不要将 `.env.local` 文件提交到 Git
- Firebase API Key 在客户端是公开的，这是正常的
- Firebase 通过授权域名和规则来保护您的应用

## 获取帮助

如果遇到问题，请检查：
1. `.env.local` 文件是否存在且格式正确
2. 所有环境变量是否都已设置
3. Firebase Console 中 Authentication 是否已启用
4. 浏览器控制台的完整错误信息
