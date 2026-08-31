# 添加 Firebase 授权域名

## 问题说明

如果登录后出现域名未授权的错误，需要在 Firebase Console 中添加授权域名。

## 解决步骤

### 1. 打开 Firebase Console

访问：https://console.firebase.google.com/

### 2. 选择你的项目

在项目列表中，选择你的 dot-matrix-generator 项目。

### 3. 进入 Authentication 设置

1. 点击左侧菜单的 **"Authentication"**（身份验证）
2. 点击 **"Settings"**（设置）标签页
3. 滚动到 **"Authorized domains"**（授权网域）部分

### 4. 添加授权域名

点击 **"Add domain"**（添加网域）按钮，然后添加以下域名：

#### 开发环境：
- `localhost`（通常已默认添加）
- `127.0.0.1`（如果需要）

#### 生产环境：
- 你的实际域名（例如：`yourdomain.com`）
- 如果有子域名，也需要添加（例如：`www.yourdomain.com`）

### 5. 特殊域名格式

如果你的应用运行在特定端口，Firebase 会自动处理端口号，所以只需要添加：
- `localhost`（而不是 `localhost:3000`）

### 6. 保存设置

添加域名后，点击 **"Save"**（保存）按钮。

## 常见域名示例

根据你的使用场景，可能需要添加：

```
localhost
127.0.0.1
yourdomain.com
www.yourdomain.com
app.yourdomain.com
```

## 验证

添加域名后：
1. 等待几分钟让设置生效
2. 刷新你的应用页面
3. 重新尝试登录

## 注意事项

- Firebase 默认已经添加了 `localhost` 和 `firebaseapp.com`
- 如果使用自定义域名，必须手动添加
- 域名更改可能需要几分钟才能生效
- 确保域名拼写正确，没有多余的空格

## 如果还是不行

如果添加域名后还是有问题，请检查：
1. 域名是否正确拼写
2. 是否保存了设置
3. 是否等待了几分钟让设置生效
4. 浏览器控制台是否有其他错误信息
