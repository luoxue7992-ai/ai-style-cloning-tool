# AI Style Cloning Tool - Backend API

智能视频剪辑助手的后端 API 服务

## 🏗️ 架构概览

### 核心服务

#### 1. **Style Analyzer** (风格分析引擎)
- 提取视频的视觉特征（字体、特效、调色）
- 分析听觉特征（BPM、情感基调）
- 检测转场和视觉元素

#### 2. **Script Optimizer** (文案优化器)
- 自动去重和精简口播文案
- 分段处理（开场、要点、总结）
- 情感标注和特效推荐

#### 3. **Video Composer** (合成引擎)
- 将新素材与参考风格对齐
- 应用样式克隆预设
- 智能 BGM 适配和视频渲染

## 📁 项目结构

```
server/
├── src/
│   ├── index.ts              # 应用入口
│   ├── types/
│   │   └── index.ts          # TypeScript 类型定义
│   ├── middleware/
│   │   └── errorHandler.ts   # 错误处理中间件
│   ├── services/
│   │   ├── styleAnalyzer.ts  # 风格分析服务
│   │   ├── scriptOptimizer.ts # 文案优化服务
│   │   └── videoComposer.ts  # 视频合成服务
│   ├── routes/
│   │   ├── health.ts         # 健康检查端点
│   │   ├── style.ts          # 风格分析 API
│   │   ├── script.ts         # 文案优化 API
│   │   └── video.ts          # 视频合成 API
│   └── utils/
│       └── logger.ts         # 日志工具
├── package.json
├── tsconfig.json
├── .env.example
└── README.md
```

## 🚀 快速开始

### 安装依赖

```bash
cd server
npm install
```

### 环境配置

```bash
cp .env.example .env
```

编辑 `.env` 文件（可选）

### 开发模式

```bash
npm run dev
```

服务器启动在 `http://localhost:3001`

### 生产构建

```bash
npm run build
npm start
```

## 📚 API 端点

### 健康检查

```bash
GET /api/health
GET /api/health/ready
```

### 风格分析

```bash
# 分析单个视频风格
POST /api/style/analyze
Content-Type: application/json

{
  "videoPath": "/path/to/video.mp4"
}

# 获取分析结果
GET /api/style/:id

# 比较多个视频风格
POST /api/style/compare
Content-Type: application/json

{
  "videoPaths": [
    "/path/to/video1.mp4",
    "/path/to/video2.mp4"
  ]
}
```

### 文案优化

```bash
# 优化文案（去重、分段）
POST /api/script/optimize
Content-Type: application/json

{
  "script": "你的文案内容..."
}

# 分析文案情感
POST /api/script/analyze-emotions
Content-Type: application/json

{
  "script": "你的文案内容..."
}
```

### 视频合成

```bash
# 合成视频
POST /api/video/compose
Content-Type: application/json

{
  "stylePackId": "style-uuid",
  "sourceVideoUrl": "/path/to/video.mp4",
  "script": "你的文案",
  "outputFormat": "landscape",
  "quality": "1080p"
}

# 获取合成进度
GET /api/video/status/:id

# 下载合成视频
GET /api/video/download/:id
```

## 🔧 主要技术

| 技术 | 用途 |
|------|------|
| **Express** | Web 框架 |
| **TypeScript** | 类型安全 |
| **FFmpeg** | 视频处理 (TODO) |
| **Sharp** | 图像处理 (TODO) |
| **Pino** | 日志记录 |
| **Zod** | 数据验证 (TODO) |

## 🗂️ 数据流

```
用户上传参考视频
        ↓
[Style Analyzer] → 提取字体、特效、调色、音频特征
        ↓
生成 Style Pack (预设包)
        ↓
用户上传新素材 + 文案
        ↓
[Script Optimizer] → 去重、分段、情感标注
        ↓
[Video Composer] → 应用风格预设、合成输出
        ↓
导出 MP4/MOV/WebM
```

## 📝 待开发功能

- [ ] 数据库集成 (MongoDB/PostgreSQL)
- [ ] 文件存储系统 (S3/本地)
- [ ] 真实 FFmpeg 视频处理
- [ ] OCR 字体识别
- [ ] AI 模型集成 (OpenAI/Google Vision)
- [ ] 认证和授权
- [ ] 速率限制
- [ ] 缓存层 (Redis)
- [ ] WebSocket 实时进度更新
- [ ] 批量处理支持

## 🐛 开发注意事项

1. 所有数据类型在 `src/types/index.ts` 中定义
2. 使用 `AppError` 处理已知错误
3. 使用 `logger` 记录重要操作
4. 服务应该是无状态的 (除了进行中的任务)
5. 异步操作使用 async/await

## 📞 联系方式

GitHub: [@luoxue7992-ai](https://github.com/luoxue7992-ai)
