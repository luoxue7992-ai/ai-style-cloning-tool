# Backend Setup Guide

## 🚀 快速开始

### 系统要求

- Python 3.10+
- Node.js 18+ (前端)
- Docker (可选，推荐)
- GPU 支持 (可选，加速处理)

### 技术栈

**后端框架**: 
- FastAPI - 异步 Web 框架
- Uvicorn - ASGI 服务器

**核心库**:
- OpenCV - 视频处理
- PyTorch - 模型推理
- Pydantic - 数据验证
- SQLAlchemy - 数据库 ORM

**存储**:
- PostgreSQL - 元数据存储
- Redis - 缓存和任务队列
- MinIO/S3 - 视频存储

---

## 📦 项目结构规划

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI 应用入口
│   ├── config.py               # 配置管理
│   ├── dependencies.py         # 依赖注入
│   ├── api/
│   │   ├── v1/
│   │   │   ├── endpoints/
│   │   │   │   ├── style.py    # 风格提取端点
│   │   │   │   ├── content.py  # 内容处理端点
│   │   │   │   ├── compose.py  # 合成端点
│   │   │   │   └── download.py # 下载端点
│   │   │   └── router.py       # 路由配置
│   ├── models/
│   │   ├── database.py         # ORM 模型
│   │   ├── schema.py           # Pydantic 模式
│   │   └── enums.py            # 枚举类型
│   ├── services/
│   │   ├── style_service.py    # 风格分析服务
│   │   ├── content_service.py  # 文案处理服务
│   │   ├── composer_service.py # 合成服务
│   │   ├── storage_service.py  # 存储服务
│   │   └── cache_service.py    # 缓存服务
│   ├── workers/
│   │   ├── composer_worker.py  # 合成任务工作进程
│   │   └── export_worker.py    # 导出任务工作进程
│   ├── ml/
│   │   ├── font_detector.py    # 字体识别
│   │   ├── color_analyzer.py   # 色彩分析
│   │   ├── audio_analyzer.py   # 音频分析
│   │   └── models/             # 预训练模型
│   ├── utils/
│   │   ├── logger.py           # 日志配置
│   │   ├── exceptions.py       # 自定义异常
│   │   ├── validators.py       # 数据验证器
│   │   └── helpers.py          # 工具函数
│   └── middleware/
│       ├── cors.py             # CORS 配置
│       ├── error_handler.py    # 错误处理
│       └── logging.py          # 日志中间件
├── tests/
│   ├── conftest.py
│   ├── test_api/
│   ├── test_services/
│   └── test_ml/
├── migrations/                 # 数据库迁移
├── scripts/
│   ├── init_db.py             # 初始化数据库
│   └── download_models.py     # 下载预训练模型
├── .env.example
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## 🛠️ 核心模块说明

### 1. Style Service (风格提取服务)

**职责**:
- 视频上传和管理
- 视频特征分析（字体、颜色、特效）
- 音频特征分析（BPM、情感）
- 风格预设生成

**主要方法**:
```python
class StyleService:
    def upload_videos(files: List[File], mode: str) -> List[str]  # 返回视频IDs
    def analyze_style(video_ids: List[str]) -> StylePreset         # 分析风格
    def extract_font_info(video_id: str) -> FontInfo              # 提取字体信息
    def extract_color_grade(video_id: str) -> ColorGrade          # 提取调色
    def analyze_audio(video_id: str) -> AudioFeature              # 分析音频
```

### 2. Content Service (内容处理服务)

**职责**:
- 文案上传和管理
- 文案优化和去重
- 文案分段
- 情感识别

**主要方法**:
```python
class ContentService:
    def upload_video(file: File) -> str                          # 返回视频ID
    def optimize_script(script: str, mode: str) -> OptimizedScript
    def detect_segments(script: str) -> List[ScriptSegment]
    def extract_emotion(text: str) -> EmotionLabel
```

### 3. Composer Service (合成服务)

**职责**:
- 合成任务管理
- 视频剪辑和对位
- 样式应用
- 渲染和导出

**主要方法**:
```python
class ComposerService:
    def create_job(req: CompositionRequest) -> CompositionJob
    def match_content(video_id: str, script: str) -> MatchResult
    def apply_style(video_id: str, style_id: str) -> VideoWithStyle
    def render_video(job_id: str) -> RenderResult
    def export_video(job_id: str, quality: str, format: str) -> ExportTask
```

### 4. ML Models (机器学习模型)

**字体识别**:
- 输入: 视频帧
- 模型: CRAFT + OCR
- 输出: 字体名称、大小、颜色、位置
- 准确率目标: >90%

**色彩分析**:
- 输入: 视频帧
- 模型: K-means 聚类
- 输出: 主色、辅色、调色等级
- 应用: LUT 生成

**音频分析**:
- 输入: BGM 音频
- 模型: 频谱分析
- 输出: BPM、情感、节奏
- 应用: 智能BGM适配

---

## 📋 部署步骤

### 步骤 1: 本地开发环境

```bash
# 1. 克隆仓库
git clone https://github.com/luoxue7992-ai/ai-style-cloning-tool.git
cd ai-style-cloning-tool

# 2. 创建虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. 安装依赖
cd backend
pip install -r requirements.txt

# 4. 配置环境变量
cp .env.example .env
# 编辑 .env 文件

# 5. 初始化数据库
python scripts/init_db.py

# 6. 下载预训练模型
python scripts/download_models.py

# 7. 启动开发服务器
python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 步骤 2: Docker Compose

```bash
# 1. 启动所有服务
docker-compose up -d

# 2. 检查日志
docker-compose logs -f api

# 3. 初始化数据库
docker-compose exec api python scripts/init_db.py

# 4. 验证健康状态
curl http://localhost:8000/api/health
```

### 步骤 3: 生产部署

```bash
# 1. 构建镜像
docker build -t styleclone-api:1.0.0 .

# 2. 推送到仓库
docker push your-registry/styleclone-api:1.0.0

# 3. 在 Kubernetes 或 VM 上部署
kubectl apply -f k8s/deployment.yaml
```

---

## 🗄️ 数据库初始化

### 创建表结构

```sql
-- 视频表
CREATE TABLE videos (
  id VARCHAR(50) PRIMARY KEY,
  file_name VARCHAR(255),
  file_size BIGINT,
  duration FLOAT,
  video_mode VARCHAR(20),  -- landscape, portrait
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  storage_path VARCHAR(255)
);

-- 风格表
CREATE TABLE styles (
  id VARCHAR(50) PRIMARY KEY,
  video_ids TEXT,  -- JSON array
  presets JSONB,   -- 提取的预设
  confidence FLOAT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 合成任务表
CREATE TABLE composition_jobs (
  id VARCHAR(50) PRIMARY KEY,
  source_video_id VARCHAR(50) REFERENCES videos(id),
  style_id VARCHAR(50) REFERENCES styles(id),
  status VARCHAR(20),  -- pending, processing, completed, failed
  progress INT,
  current_stage VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 导出任务表
CREATE TABLE export_tasks (
  id VARCHAR(50) PRIMARY KEY,
  job_id VARCHAR(50) REFERENCES composition_jobs(id),
  quality VARCHAR(20),    -- 4k, 1080p, 720p
  format VARCHAR(20),     -- mp4, mov, webm
  file_size BIGINT,
  status VARCHAR(20),
  download_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 📦 依赖包列表

```
# requirements.txt

# Web Framework
fastapi==0.104.1
uvicorn[standard]==0.24.0
pydantic==2.5.0
pydantic-settings==2.1.0

# Database
sqlalchemy==2.0.23
alembic==1.13.1
psycopg2-binary==2.9.9

# Cache & Task Queue
redis==5.0.1
celery==5.3.4

# Video Processing
opencv-python==4.8.1.78
ffmpeg-python==0.2.1

# ML & AI
torch==2.1.1
torchvision==0.16.1
onnx==1.14.1
numpy==1.26.2
scipy==1.11.4

# Storage
boto3==1.34.2
minio==7.2.0

# Utilities
python-multipart==0.0.6
aiofiles==23.2.1
python-dotenv==1.0.0
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
email-validator==2.1.0

# Logging & Monitoring
loguru==0.7.2
prometheus-client==0.19.0

# Testing
pytest==7.4.3
pytest-asyncio==0.21.1
httpx==0.25.2

# Development
black==23.12.1
flake8==6.1.0
mypy==1.7.1
isort==5.13.2
```

---

## 🔐 环境变量配置

```env
# .env 文件

# API 配置
API_HOST=0.0.0.0
API_PORT=8000
API_WORKERS=4
DEBUG=False

# 数据库
DATABASE_URL=postgresql://user:password@localhost/styleclone_db

# Redis
REDIS_URL=redis://localhost:6379/0

# 存储配置
STORAGE_BACKEND=local  # local, s3, minio
STORAGE_PATH=/data/videos
S3_BUCKET=styleclone-videos
S3_REGION=us-east-1

# 文件限制
MAX_UPLOAD_SIZE=536870912  # 500MB
ALLOWED_VIDEO_FORMATS=mp4,mov,webm

# 处理配置
GPU_ENABLED=False
MAX_WORKERS=4
TASK_TIMEOUT=600  # 10 minutes

# 日志
LOG_LEVEL=INFO
LOG_FILE=/var/log/styleclone/api.log

# CORS
CORS_ORIGINS=["http://localhost:3000", "https://yourdomain.com"]
```

---

## ✅ 验证部署

```bash
# 1. 检查健康状态
curl http://localhost:8000/api/health

# 2. 查看 API 文档
open http://localhost:8000/docs

# 3. 测试上传
curl -X POST http://localhost:8000/api/style/upload \
  -F "videos=@test_video.mp4" \
  -F "video_mode=landscape"

# 4. 查看数据库
psql -U user -d styleclone_db -c "SELECT COUNT(*) FROM videos;"
```

---

## 🚨 常见问题

### Q: 模型下载失败
**A**: 检查网络连接，手动下载到 `app/ml/models/` 目录

### Q: GPU 不被识别
**A**: 安装 CUDA 工具包和兼容的 PyTorch 版本

### Q: 数据库连接错误
**A**: 检查 PostgreSQL 是否运行，验证 DATABASE_URL

---

**下一步**: 部署完成后，前往 http://localhost:3000 使用 Web UI
