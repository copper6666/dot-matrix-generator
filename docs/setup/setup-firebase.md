# Firebase 配置步骤（详细版）

## 📋 第一步：创建 Firebase 项目

1. **访问 Firebase Console**
   - 打开浏览器，访问：https://console.firebase.google.com/
   - 使用你的 Google 账号登录

2. **创建新项目**
   - 点击"添加项目"或"创建项目"
   - 输入项目名称（例如：`dot-matrix-generator`）
   - 点击"继续"
   - 可以选择是否启用 Google Analytics（建议先不启用，简化流程）
   - 点击"创建项目"
   - 等待项目创建完成（约30秒）

## 📋 第二步：添加 Web 应用

1. **进入项目后，你会看到项目概览页面**
   - 找到"您的应用"部分
   - 点击 Web 图标（</>）

2. **注册应用**
   - 输入应用昵称（例如：`Dot Matrix Web`）
   - **重要：不要勾选"同时设置 Firebase Hosting"**（除非你需要）
   - 点击"注册应用"

3. **复制配置信息**
   - 你会看到类似这样的代码：
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSyC...",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789012",
     appId: "1:123456789012:web:abc123def456"
   };
   ```
   - **不要关闭这个页面！** 我们需要这些信息

## 📋 第三步：填写环境变量

1. **打开项目中的 `.env.local` 文件**
   - 文件位置：项目根目录下的 `.env.local`

2. **将 Firebase 配置填入对应位置**
   ```env
   GEMINI_API_KEY=PLACEHOLDER_API_KEY

   # Firebase Configuration
   VITE_FIREBASE_API_KEY=AIzaSyC...（这里填 apiKey 的值）
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com（这里填 authDomain 的值）
   VITE_FIREBASE_PROJECT_ID=your-project-id（这里填 projectId 的值）
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com（这里填 storageBucket 的值）
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012（这里填 messagingSenderId 的值）
   VITE_FIREBASE_APP_ID=1:123456789012:web:abc123def456（这里填 appId 的值）
   ```

   **示例：**
   ```env
   VITE_FIREBASE_API_KEY=AIzaSyC1234567890abcdefghijklmnop
   VITE_FIREBASE_AUTH_DOMAIN=my-dot-matrix.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=my-dot-matrix
   VITE_FIREBASE_STORAGE_BUCKET=my-dot-matrix.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
   VITE_FIREBASE_APP_ID=1:123456789012:web:abc123def456789
   ```

## 📋 第四步：启用 Authentication

1. **在 Firebase Console 左侧菜单**
   - 点击"Authentication"（身份验证）

2. **开始使用**
   - 如果看到"开始使用"按钮，点击它

3. **启用 Google 登录**
   - 点击"登录方法"标签页
   - 找到"Google"，点击它
   - 点击"启用"开关
   - 选择项目支持邮箱（默认即可）
   - 点击"保存"

4. **启用邮箱登录**
   - 找到"邮箱/密码"，点击它
   - 点击"启用"开关
   - **重要：** 在"授权网域"部分，确保 `localhost` 已添加
   - **重要：** 选择"Email link (passwordless sign-in)"选项
   - 点击"保存"

## 📋 第五步：配置授权域名

1. **在 Authentication > Settings**
   - 找到"授权网域"部分
   - 确保包含以下域名：
     - `localhost`（开发环境）
     - 你的生产域名（如果已部署）

## 📋 第六步：重启开发服务器

1. **停止当前服务器**
   - 在终端按 `Ctrl + C`

2. **重新启动**
   ```bash
   npm run dev
   ```

## ✅ 验证配置

配置完成后，你应该能够：
- ✅ 看到登录界面（而不是错误提示）
- ✅ 点击"使用Google账号登录"按钮
- ✅ 输入邮箱并发送验证码

## 🆘 遇到问题？

如果看到错误，检查：
1. `.env.local` 文件中的所有变量是否都已填写（不能为空）
2. 变量值是否正确（没有多余的空格或引号）
3. 是否已重启开发服务器
4. Firebase Console 中 Authentication 是否已启用

## 📝 快速检查清单

- [ ] Firebase 项目已创建
- [ ] Web 应用已注册
- [ ] 配置信息已复制
- [ ] `.env.local` 文件已填写完整
- [ ] Google 登录已启用
- [ ] 邮箱登录已启用（Email link 模式）
- [ ] localhost 已在授权域名中
- [ ] 开发服务器已重启
