# AI Style Cloning Tool 🎬✨

智能视频剪辑助手 - 上传即学习，输入即成片

## 🌟 功能特性

### 核心能力
- **风格基因提取** - 深度分析参考视频的视觉与听觉特征
- **智能文案优化** - 自动去重、分段、结构化处理
- **自动化合成** - 一键应用风格到新素材
- **多格式导出** - 支持 4K/1080p/720p 与 MP4/MOV/WebM

### 用户工作流
1. 📤 **上传参考视频** - 1-3 个学习样本
2. 📹 **上传新素材** - 原始视频 + 文案
3. ⚡ **AI 处理** - 自动分析、对齐、合成
4. 👁️ **预览导出** - 微调细节后导出成片

## 🚀 快速开始

### 环境要求
- Node.js 18+
- npm 或 yarn

### 安装与运行

```bash
# 克隆项目
git clone https://github.com/luoxue7992-ai/ai-style-cloning-tool.git
cd ai-style-cloning-tool

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 打开浏览器
# http://localhost:3000
```

### 生产构建

```bash
npm run build
npm run preview
```

## 📁 项目结构

```
src/
├── components/           # React 组件
│   ├── Navbar.tsx
│   ├── WorkflowStep.tsx
│   ├── steps/           # 工作流步骤
│   │   ├── StyleInput.tsx    # 第一步：参考视频
│   │   ├── ContentInput.tsx   # 第二步：新素材
│   │   ├── Processing.tsx     # 第三步：AI处理
│   │   └── Preview.tsx        # 第四步：预览导出
│   └── common/          # 通用组件
│       ├── FileUploader.tsx
│       └── Button.tsx
├── store/
│   └── workflowStore.ts # Zustand 状态管理
├── App.tsx              # 主应用
├── main.tsx             # 入口点
└── index.css            # 全局样式
```

## 🎨 设计特点

- **科技感深色主题** - 暗灰渐变 + 青蓝高光
- **极简交互** - 4 步流程，清晰反馈
- **流畅动画** - Framer Motion 微交互
- **响应式布局** - Tailwind CSS 移动适配

## 🔧 技术栈

| 类别 | 技术 |
|------|------|
| UI框架 | React 18 |
| 动画库 | Framer Motion |
| 样式 | Tailwind CSS |
| 状态管理 | Zustand |
| 构建工具 | Vite |
| 类型检查 | TypeScript |
| 图标库 | Lucide React |

## 📋 开发路线

### V1.0 (当前)
- ✅ Web UI 框架完成
- ⬜ 后端 API 集成
- ⬜ 视频处理引擎
- ⬜ 模型推理服务

### V1.1 (计划)
- 批量处理支持
- YouTube/TikTok 链接导入
- 自定义模板库

### V2.0 (未来)
- 移动端应用
- 实时预览
- 云存储集成

## 📝 PRD 参考

本项目基于以下核心需求开发：

- **风格基因提取引擎** - 深度反向解析视频特征
- **智能文案优化器** - 结构化文案处理
- **自动化合成引擎** - 一键风格应用

详见 `PRD.md`

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 📧 联系方式

- GitHub: [@luoxue7992-ai](https://github.com/luoxue7992-ai)
- 反馈与建议：欢迎在 Issues 中讨论

---

**Made with ❤️ by StyleClone AI Team**
