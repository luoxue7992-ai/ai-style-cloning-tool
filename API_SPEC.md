# AI Style Cloning Tool - Backend API Specification

**Version**: 1.0.0

**Base URL**: `/api/v1`

**Date**: 2026-05-09

---

## 📋 目录

- [通用规范](#通用规范)
- [错误处理](#错误处理)
- [认证](#认证)
- [API 端点](#api-端点)
  - [健康检查](#健康检查)
  - [风格提取](#风格提取)
  - [内容处理](#内容处理)
  - [自动合成](#自动合成)
  - [下载管理](#下载管理)

---

## 通用规范

### 请求格式

所有请求应包含标准 HTTP 头：

```
Content-Type: application/json
User-Agent: StyleClone-AI/1.0
```

### 响应格式

所有响应遵循统一的 JSON 结构：

```json
{
  "code": 200,
  "message": "Success",
  "data": {},
  "timestamp": "2026-05-09T07:11:56Z"
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `code` | number | HTTP 状态码 |
| `message` | string | 响应消息 |
| `data` | object | 业务数据 |
| `timestamp` | string | ISO 8601 时间戳 |

---

## 错误处理

### 错误响应格式

```json
{
  "code": 400,
  "message": "Invalid request parameters",
  "data": {
    "errors": [
      {
        "field": "videos",
        "message": "At least 1 video is required"
      }
    ]
  },
  "timestamp": "2026-05-09T07:11:56Z"
}
```

### 常见错误码

| 错误码 | 说明 | 处理方案 |
|--------|------|----------|
| 400 | 请求参数错误 | 检查请求体和参数 |
| 401 | 认证失败 | 重新登录或刷新令牌 |
| 403 | 权限不足 | 检查用户权限 |
| 404 | 资源不存在 | 确认资源 ID |
| 409 | 冲突（文件已存在） | 使用覆盖参数或新文件 |
| 422 | 业务逻辑错误 | 检查业务条件 |
| 500 | 服务器错误 | 重试或联系支持 |
| 503 | 服务暂时不可用 | 稍后重试 |

---

## 认证

### API Key (当前不需要，后续版本添加)

未来版本会添加 API Key 认证。当前所有端点对公开访问。

---

## API 端点

### 健康检查

#### GET `/health`

检查 API 服务状态。

**请求示例**:

```bash
curl -X GET http://localhost:8000/api/health
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Service is healthy",
  "data": {
    "status": "ok",
    "version": "1.0.0",
    "timestamp": "2026-05-09T07:11:56Z"
  },
  "timestamp": "2026-05-09T07:11:56Z"
}
```

---

## 风格提取

### POST `/style/upload`

上传参考视频文件。

**参数**:

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `videos` | File[] | ✅ | 1-3 个参考视频文件 (MP4, MOV) |
| `video_mode` | string | ✅ | `landscape` 或 `portrait` |

**请求示例**:

```bash
curl -X POST http://localhost:8000/api/style/upload \
  -F "videos=@ref1.mp4" \
  -F "videos=@ref2.mp4" \
  -F "video_mode=landscape"
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Videos uploaded successfully",
  "data": {
    "video_ids": [
      "vid_abc123def456",
      "vid_xyz789uvw012"
    ],
    "upload_timestamp": "2026-05-09T07:11:56Z"
  },
  "timestamp": "2026-05-09T07:11:56Z"
}
```

**错误示例** (400):

```json
{
  "code": 400,
  "message": "Validation failed",
  "data": {
    "errors": [
      {
        "field": "videos",
        "message": "Maximum 3 videos allowed"
      },
      {
        "field": "video_mode",
        "message": "Invalid video_mode value"
      }
    ]
  },
  "timestamp": "2026-05-09T07:11:56Z"
}
```

---

### POST `/style/analyze`

分析上传的参考视频并提取风格基因。

**参数**:

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `video_ids` | string[] | ✅ | 来自 `/style/upload` 的视频 ID |

**请求体**:

```json
{
  "video_ids": ["vid_abc123def456", "vid_xyz789uvw012"]
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Analysis completed",
  "data": {
    "style_id": "style_2026050900001",
    "created_at": "2026-05-09T07:11:56Z",
    "video_count": 2,
    "presets": {
      "font_family": "PingFang SC",
      "font_size": 32,
      "font_color": "#FFFFFF",
      "font_stroke": true,
      "font_shadow": true,
      "position": { "x": 50, "y": 80 },
      "transition_type": "fade",
      "color_grade": "cinematic_cool",
      "bpm": 120,
      "emotion": "energetic",
      "bgm_volume": 0.75
    },
    "confidence": 0.92
  },
  "timestamp": "2026-05-09T07:11:56Z"
}
```

---

### GET `/style/{styleId}/presets`

获取已保存的风格预设。

**请求示例**:

```bash
curl -X GET http://localhost:8000/api/style/style_2026050900001/presets
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Presets retrieved",
  "data": {
    "style_id": "style_2026050900001",
    "presets": { /* 同上 */ }
  },
  "timestamp": "2026-05-09T07:11:56Z"
}
```

---

## 内容处理

### POST `/content/upload-video`

上传原始素材视频。

**参数**:

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `video` | File | ✅ | 单个视频文件 (MP4, MOV) |

**请求示例**:

```bash
curl -X POST http://localhost:8000/api/content/upload-video \
  -F "video=@source.mp4"
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Video uploaded successfully",
  "data": {
    "video_id": "src_vid_abc123",
    "duration": 180.5,
    "resolution": "1920x1080",
    "fps": 30
  },
  "timestamp": "2026-05-09T07:11:56Z"
}
```

---

### POST `/content/optimize-script`

优化和精简文案。

**参数**:

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `script` | string | ✅ | 原始文案（中文或英文） |
| `mode` | string | ❌ | `aggressive`, `balanced`, `conservative` (默认: balanced) |

**请求体**:

```json
{
  "script": "大家好，今天给大家分享一个有趣的技巧。首先，我们需要准备好工具。其次，按照步骤一步步操作。最后，检查效果。感谢大家观看！",
  "mode": "balanced"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Script optimized",
  "data": {
    "original": "大家好，今天给大家分享...",
    "optimized": "今天分享一个有趣的技巧：准备工具、按步骤操作、检查效果。感谢观看！",
    "removed_redundancy": 0.25,
    "removed_count": 3,
    "optimization_details": [
      { "type": "redundancy_removal", "removed": "大家好，今天给大家分享" },
      { "type": "conjunction_optimization", "removed": "首先...其次...最后" }
    ]
  },
  "timestamp": "2026-05-09T07:11:56Z"
}
```

---

### POST `/content/detect-segments`

自动检测文案段落和情感。

**参数**:

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `script` | string | ✅ | 优化后的文案 |

**请求体**:

```json
{
  "script": "今天分享一个有趣的技巧。首先准备工具。其次按步骤操作。最后检查效果！"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Segments detected",
  "data": [
    {
      "text": "今天分享一个有趣的技巧",
      "type": "opening",
      "emotion": "positive",
      "start_time": 0,
      "end_time": 3
    },
    {
      "text": "首先准备工具",
      "type": "point",
      "emotion": "neutral",
      "start_time": 3,
      "end_time": 6
    },
    {
      "text": "其次按步骤操作",
      "type": "point",
      "emotion": "neutral",
      "start_time": 6,
      "end_time": 9
    },
    {
      "text": "最后检查效果",
      "type": "point",
      "emotion": "positive",
      "start_time": 9,
      "end_time": 12
    }
  ],
  "timestamp": "2026-05-09T07:11:56Z"
}
```

---

## 自动合成

### POST `/compose/create`

创建合成任务。

**参数**:

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `source_video_id` | string | ✅ | 源视频 ID |
| `style_id` | string | ✅ | 风格 ID |
| `script` | string | ✅ | 优化后的文案 |
| `video_mode` | string | ✅ | `landscape` 或 `portrait` |

**请求体**:

```json
{
  "source_video_id": "src_vid_abc123",
  "style_id": "style_2026050900001",
  "script": "优化后的文案...",
  "video_mode": "landscape"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Composition job created",
  "data": {
    "job_id": "job_2026050900001",
    "status": "pending",
    "progress": 0,
    "current_stage": "queued",
    "created_at": "2026-05-09T07:11:56Z",
    "updated_at": "2026-05-09T07:11:56Z",
    "estimated_duration": 300
  },
  "timestamp": "2026-05-09T07:11:56Z"
}
```

---

### GET `/compose/{jobId}/status`

查询合成任务状态。

**请求示例**:

```bash
curl -X GET http://localhost:8000/api/compose/job_2026050900001/status
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Job status retrieved",
  "data": {
    "job_id": "job_2026050900001",
    "status": "processing",
    "progress": 45,
    "current_stage": "applying_style",
    "created_at": "2026-05-09T07:11:56Z",
    "updated_at": "2026-05-09T07:15:30Z",
    "stages": [
      {
        "name": "analyzing_style",
        "status": "completed",
        "progress": 100
      },
      {
        "name": "matching_content",
        "status": "completed",
        "progress": 100
      },
      {
        "name": "applying_style",
        "status": "processing",
        "progress": 45
      },
      {
        "name": "rendering",
        "status": "pending",
        "progress": 0
      }
    ]
  },
  "timestamp": "2026-05-09T07:15:30Z"
}
```

**可能的状态值**:

- `pending` - 等待处理
- `processing` - 正在处理
- `completed` - 已完成
- `failed` - 处理失败

---

### GET `/compose/{jobId}/preview`

获取合成预览链接。

**请求示例**:

```bash
curl -X GET http://localhost:8000/api/compose/job_2026050900001/preview
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Preview retrieved",
  "data": {
    "preview_url": "https://cdn.example.com/previews/job_2026050900001.mp4",
    "duration": 180.5,
    "thumbnail_url": "https://cdn.example.com/thumbnails/job_2026050900001.jpg",
    "created_at": "2026-05-09T07:15:30Z"
  },
  "timestamp": "2026-05-09T07:15:30Z"
}
```

---

### POST `/compose/{jobId}/export`

导出视频文件。

**参数**:

| 参数 | 类型 | 必需 | 说明 |
|------|------|------|------|
| `quality` | string | ✅ | `4k`, `1080p`, 或 `720p` |
| `format` | string | ✅ | `mp4`, `mov`, 或 `webm` |

**请求体**:

```json
{
  "quality": "1080p",
  "format": "mp4"
}
```

**成功响应** (200):

```json
{
  "code": 200,
  "message": "Export job started",
  "data": {
    "export_id": "exp_2026050900001",
    "quality": "1080p",
    "format": "mp4",
    "status": "processing",
    "progress": 0,
    "created_at": "2026-05-09T07:16:00Z",
    "estimated_duration": 120
  },
  "timestamp": "2026-05-09T07:16:00Z"
}
```

---

## 下载管理

### GET `/downloads/{jobId}/{exportId}`

下载已导出的视频文件。

**请求示例**:

```bash
curl -X GET http://localhost:8000/api/downloads/job_2026050900001/exp_2026050900001 \
  --output video.mp4
```

**成功响应** (200):

- Content-Type: `video/mp4` (或对应格式)
- 返回二进制视频文件

**响应头**:

```
Content-Type: video/mp4
Content-Length: 450000000
Content-Disposition: attachment; filename="composition_1080p.mp4"
Cache-Control: public, max-age=86400
```

---

## 📊 工作流完整示例

### 1. 上传参考视频

```bash
curl -X POST http://localhost:8000/api/style/upload \
  -F "videos=@ref1.mp4" \
  -F "video_mode=landscape"

# 响应: { video_ids: ["vid_abc123"] }
```

### 2. 分析并提取风格

```bash
curl -X POST http://localhost:8000/api/style/analyze \
  -H "Content-Type: application/json" \
  -d '{"video_ids": ["vid_abc123"]}'

# 响应: { style_id: "style_2026050900001", presets: {...} }
```

### 3. 上传源视频

```bash
curl -X POST http://localhost:8000/api/content/upload-video \
  -F "video=@source.mp4"

# 响应: { video_id: "src_vid_abc123" }
```

### 4. 优化文案

```bash
curl -X POST http://localhost:8000/api/content/optimize-script \
  -H "Content-Type: application/json" \
  -d '{"script": "原始文案...", "mode": "balanced"}'

# 响应: { optimized: "优化后文案...", removed_redundancy: 0.25 }
```

### 5. 创建合成任务

```bash
curl -X POST http://localhost:8000/api/compose/create \
  -H "Content-Type: application/json" \
  -d '{
    "source_video_id": "src_vid_abc123",
    "style_id": "style_2026050900001",
    "script": "优化后文案...",
    "video_mode": "landscape"
  }'

# 响应: { job_id: "job_2026050900001", status: "pending" }
```

### 6. 轮询检查状态

```bash
# 每 3 秒检查一次
for i in {1..100}; do
  curl -X GET http://localhost:8000/api/compose/job_2026050900001/status
  sleep 3
done
```

### 7. 导出视频

```bash
curl -X POST http://localhost:8000/api/compose/job_2026050900001/export \
  -H "Content-Type: application/json" \
  -d '{"quality": "1080p", "format": "mp4"}'

# 响应: { export_id: "exp_2026050900001", status: "processing" }
```

### 8. 下载视频

```bash
curl -X GET http://localhost:8000/api/downloads/job_2026050900001/exp_2026050900001 \
  --output my_video.mp4
```

---

## 🔧 开发部署

### 环境变量配置

```env
# .env.example
API_URL=http://localhost:8000
API_PORT=8000
API_WORKERS=4

# 存储配置
STORAGE_BACKEND=local  # local, s3, gcs
STORAGE_PATH=/tmp/styleclone

# 处理配置
MAX_VIDEO_SIZE=536870912  # 500MB
VIDEO_FORMATS=mp4,mov
```

### Docker 部署

```dockerfile
FROM python:3.10-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000
CMD ["python", "-m", "uvicorn", "main:app", "--host", "0.0.0.0"]
```

### 启动服务

```bash
# 本地开发
python -m uvicorn main:app --reload

# 生产环境
gunicorn -w 4 -b 0.0.0.0:8000 main:app
```

---

## 📝 更新日志

### v1.0.0 (2026-05-09)

✅ 初始版本发布
- 风格提取 API
- 内容处理 API
- 自动合成 API
- 下载管理 API

### v1.1.0 (规划中)

- [ ] WebSocket 实时处理进度
- [ ] 批量处理支持
- [ ] API Key 认证
- [ ] 速率限制

---

## 🆘 常见问题

### Q: API 超时如何处理？

**A**: 合成任务可能需要 2-5 分钟。建议：
1. 设置客户端超时为 600s
2. 使用长轮询（每 3-5 秒检查一次）
3. 考虑使用 WebSocket 获取实时更新（v1.1）

### Q: 支持哪些视频格式？

**A**: 当前支持：
- MP4 (H.264, H.265)
- MOV (Apple ProRes)
- WebM (VP9)

未来考虑添加 MKV、AVI。

### Q: 如何处理大文件？

**A**: 
- 单个文件限制 500MB
- 支持分片上传（规划中）
- 建议使用压缩视频

---

## 📧 技术支持

- GitHub Issues: https://github.com/luoxue7992-ai/ai-style-cloning-tool/issues
- 邮件: support@styleclone.ai

---

**Made with ❤️ by StyleClone AI Team**
