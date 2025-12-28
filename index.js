const express = require('express');
const app = express();
const port = 3000;

// 你的 API Key，实际生产环境中建议使用环境变量
// 为了演示，这里硬编码，请替换为你实际的 API Key
const EXPECTED_API_KEY = 'new1_a332a6a6fe274d4cb4734353a3dd16da' || 'your_api_key_here';

// 全局请求日志中间件 (放在最前面，确保能记录所有请求)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] 收到请求: ${req.method} ${req.url}`);
    console.log('Headers:', JSON.stringify(req.headers, null, 2)); // 打印 Headers 以便调试
    next();
});

// 解析 JSON 请求体
app.use(express.json());
// 解析 URL-encoded 请求体 (以防万一)
app.use(express.urlencoded({ extended: true }));

// 验证 Webhook 请求的中间件
const verifyWebhookRequest = (req, res, next) => {
    const receivedApiKey = req.headers['x-api-key'];

    // 注意：有些平台验证请求可能不带 API Key，如果是这种情况，需要根据实际需求放行
    // 这里暂时保持严格验证，但打印日志
    if (!receivedApiKey || receivedApiKey !== EXPECTED_API_KEY) {
        console.warn(`[警告] 未授权的访问尝试。收到 Key: ${receivedApiKey || '无'}`);
        return res.status(401).json({ error: 'Unauthorized request', message: 'API Key 验证失败' });
    }

    next();
};

// Webhook 验证路由 (GET) - 支持 /webhook 和根路径 /
app.get(['/webhook', '/'], (req, res) => {
    console.log(`收到 Webhook 验证请求 (GET) - Path: ${req.path}`);
    res.status(200).send('Webhook is active');
});

// Webhook 处理逻辑
const handleWebhookEvent = (req, res) => {
    try {
        const eventData = req.body || {}; // 防止 undefined

        console.log('--------------------------------------------------');
        // 安全地访问 event_type
        const eventType = eventData.event_type || 'unknown_event';
        console.log(`[${new Date().toISOString()}] 收到 Webhook 事件:`, eventType);

        // 打印完整的事件数据以便调试
        console.log('完整数据:', JSON.stringify(eventData, null, 2));

        if (eventData.tweets) {
            console.log(`收到 ${eventData.tweets.length} 条推文:`);
            eventData.tweets.forEach(tweet => {
                const tweetTime = new Date(tweet.createdAt);
                const receiveTime = new Date();
                const latencyMs = receiveTime - tweetTime;
                const latencySec = (latencyMs / 1000).toFixed(2);

                // 格式化时间为 YYYY-MM-DD HH:mm:ss
                const formattedTime = tweetTime.toLocaleString('zh-CN', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false
                });

                console.log('--------------------------------------------------');
                console.log(`时间: ${formattedTime}`);
                console.log(`延迟: ${latencySec} 秒 (接收耗时)`);
                console.log(`用户: ${tweet.author.name} (@${tweet.author.userName})`);
                console.log(`内容: ${tweet.text}`);
                console.log(`链接: ${tweet.url}`);
                console.log('--------------------------------------------------');
            });
        }

        // 必须返回 200 OK
        res.status(200).json({ status: 'success', message: 'Webhook received successfully' });
    } catch (error) {
        console.error('处理 Webhook 数据时出错:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

// Webhook 接收路由 (POST) - 支持 /webhook 和根路径 /
app.post(['/webhook', '/'], verifyWebhookRequest, handleWebhookEvent);

// 启动服务器
app.listen(port, () => {
    console.log(`Webhook 接收服务正在运行: http://localhost:${port}`);
    console.log(`配置的 API Key: ${EXPECTED_API_KEY}`);
    console.log('等待接收 Twitter 数据...');
});
