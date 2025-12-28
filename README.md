# X-Watch-Webhook

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-v12+-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-5.x-000000?style=flat-square&logo=express&logoColor=white" alt="Express">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="License">
</p>

一个基于 **Node.js + Express** 的轻量级 Webhook 接收服务，专门设计用于接收和处理来自 [TwitterAPI.io](https://twitterapi.io/) 的实时推文数据流。

---

## ✨ 功能特性

- 🎯 **定向监听** - 支持监听指定用户的推文，精准追踪目标账号动态
- 🚀 **实时接收** - 监听 `/webhook` 端点，实时接收 POST 请求
- ⚡ **低延迟** - 本地调试 + 内网穿透场景下，推文接收延迟仅约 **2 秒**
- 🔐 **安全验证** - 通过 `X-API-Key` 请求头验证，确保请求来源合法
- 📊 **数据解析** - 自动解析 JSON 格式的推文数据
- ⏱️ **延迟统计** - 计算并显示推文从发布到接收的延迟时间
- 📝 **详细日志** - 输出完整的请求日志和推文信息，便于调试

---

## 🛠️ 环境要求

- **Node.js** >= 12.0.0
- **npm** (Node 包管理器)

---

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/your-username/x-watch-webhook.git
cd x-watch-webhook
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置 API Key

编辑 `index.js` 文件，将 `EXPECTED_API_KEY` 修改为你的 API Key：

```javascript
const EXPECTED_API_KEY = 'your_api_key_here';
```

或者通过环境变量设置（推荐）：

**Windows (PowerShell):**
```powershell
$env:API_KEY="你的密钥"; node index.js
```

**Linux / macOS:**
```bash
API_KEY=你的密钥 node index.js
```

### 4. 启动服务

```bash
node index.js
```

成功启动后，你将看到：

```
Webhook 接收服务正在运行: http://localhost:3000
配置的 API Key: your_api_key_here
等待接收 Twitter 数据...
```

---

## 📡 API 端点

| 方法 | 端点 | 说明 |
| :---: | :--- | :--- |
| `GET` | `/` 或 `/webhook` | Webhook 验证端点，返回 `200 OK` |
| `POST` | `/` 或 `/webhook` | 接收推文数据（需要 `X-API-Key` 头） |

### 请求示例

```bash
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -H "X-API-Key: your_api_key_here" \
  -d '{
    "event_type": "tweet",
    "tweets": [
      {
        "id": "1234567890",
        "text": "Hello World!",
        "createdAt": "2024-01-01T12:00:00.000Z",
        "url": "https://twitter.com/user/status/1234567890",
        "author": {
          "name": "Test User",
          "userName": "testuser"
        }
      }
    ]
  }'
```

### 响应格式

**成功 (200):**
```json
{
  "status": "success",
  "message": "Webhook received successfully"
}
```

**未授权 (401):**
```json
{
  "error": "Unauthorized request",
  "message": "API Key 验证失败"
}
```

---

## ☁️ 部署指南

### 开发环境 (使用 ngrok)

由于 TwitterAPI.io 需要公网可访问的 URL，开发时可使用 [ngrok](https://ngrok.com/) 进行内网穿透：

```bash
ngrok http 3000
```

这将生成一个类似 `https://xxxx.ngrok.io` 的公网 URL。

### 配置 TwitterAPI.io

1. 登录 [TwitterAPI.io](https://twitterapi.io/) 控制台
2. 找到 Webhook 设置
3. 将 **Webhook URL** 设置为：`https://your-domain.com/webhook`
4. 确保 API Key 配置正确

---

## 📦 项目结构

```
twitter-webhook-listener/
├── index.js          # 主服务文件
├── package.json      # 项目配置
├── package-lock.json # 依赖锁定文件
└── README.md         # 项目说明
```

---

## �️ Roadmap

后续计划增加以下消息推送渠道，实现推文实时通知：

- [ ] 📬 **Telegram Bot** - 推送到 Telegram 群组或私聊
- [ ] 🪶 **飞书机器人** - 推送到飞书群组
- [ ] 📧 **邮件通知** - 通过 SMTP 发送邮件提醒
- [ ] 💬 **Discord Webhook** - 推送到 Discord 频道
- [ ] 🔔 **微信推送** - 通过 Server酱/PushPlus 等服务推送

欢迎通过 Issue 提出更多推送渠道需求！

---

## �📄 License

本项目采用 [MIT License](LICENSE) 开源协议。

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

<p align="center">
  Made with ❤️ for Twitter Data Streaming
</p>
