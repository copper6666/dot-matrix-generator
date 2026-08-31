# 错误排查指南

## 常见错误及解决方案

### 1. Firebase未正确配置错误

**错误信息：**
- `Firebase未正确配置，请检查环境变量设置`
- `Firebase初始化失败`

**解决方案：**

1. 确保已创建 `.env.local` 文件（在项目根目录）
2. 添加所有必需的Firebase环境变量：
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

3. 重启开发服务器：
   ```bash
   npm run dev
   ```

### 2. Firebase Authentication未启用

**错误信息：**
- `Google登录失败`
- `发送验证码失败`

**解决方案：**

1. 访问 [Firebase Console](https://console.firebase.google.com/)
2. 选择您的项目
3. 进入 **Authentication** > **Sign-in method**
4. 启用以下登录方式：
   - **Google** - 点击启用，保存默认设置
   - **Email/Password** - 点击启用，选择"Email link (passwordless sign-in)"

### 3. 授权域名未配置

**错误信息：**
- `unauthorized domain`

**解决方案：**

1. 在 Firebase Console 中，进入 **Authentication** > **Settings** > **Authorized domains**
2. 添加您的域名（开发环境通常是 `localhost`）

### 4. 环境变量未加载

**错误信息：**
- `undefined` 相关的Firebase配置

**解决方案：**

1. 确保环境变量文件名是 `.env.local`（不是 `.env`）
2. 确保所有变量都以 `VITE_` 开头
3. 重启开发服务器

### 5. 模块导入错误

**错误信息：**
- `Cannot find module 'firebase/app'`
- `Cannot find module 'firebase/auth'`

**解决方案：**

```bash
npm install firebase
```

### 6. TypeScript类型错误

**错误信息：**
- Type errors related to Firebase

**解决方案：**

Firebase SDK已包含TypeScript类型定义，如果仍有错误，尝试：

```bash
npm install --save-dev @types/node
```

## 测试登录功能

### Google登录测试

1. 确保Firebase已正确配置
2. 点击"使用Google账号登录"按钮
3. 选择Google账号完成授权

### 邮箱验证码登录测试

1. 输入有效的邮箱地址
2. 点击"发送验证码到邮箱"
3. 查收邮件（可能在垃圾邮件文件夹）
4. 点击邮件中的链接完成登录

## 开发环境检查清单

- [ ] 已安装所有依赖 (`npm install`)
- [ ] 已创建 `.env.local` 文件
- [ ] 已配置所有Firebase环境变量
- [ ] Firebase项目中已启用Authentication
- [ ] 已启用Google和Email/Password登录方式
- [ ] 授权域名已配置（包含localhost）
- [ ] 开发服务器已重启

## 获取帮助

如果问题仍然存在，请检查：

1. 浏览器控制台的完整错误信息
2. 网络请求是否成功（在Network标签中查看）
3. Firebase Console中的日志和错误信息
