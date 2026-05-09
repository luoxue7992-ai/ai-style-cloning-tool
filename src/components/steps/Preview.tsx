import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, Edit2, RotateCcw } from 'lucide-react'
import { useWorkflowStore } from '../../store/workflowStore'
import Button from '../common/Button'

interface PreviewProps {
  onBackEdit: () => void
}

export default function Preview({ onBackEdit }: PreviewProps) {
  const [selectedQuality, setSelectedQuality] = useState<'4k' | '1080p' | '720p'>('1080p')
  const { projectData } = useWorkflowStore()

  const qualities = [
    { id: '4k', label: '4K (2160p)', size: '1.2 GB' },
    { id: '1080p', label: '1080p', size: '450 MB' },
    { id: '720p', label: '720p', size: '180 MB' },
  ]

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">预览与导出</h2>
        <p className="text-slate-400">检查效果，选择导出格式</p>
      </div>

      {/* 视频预览 */}
      <motion.div
        className="bg-slate-900 border border-slate-700 rounded-lg overflow-hidden mb-8 aspect-video"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="text-slate-400">视频预览</p>
            <p className="text-xs text-slate-500 mt-2">03:45</p>
          </div>
        </div>
      </motion.div>

      {/* 导出选项 */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* 质量选择 */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 className="text-white font-semibold mb-4">导出质量</h3>
          <div className="space-y-3">
            {qualities.map((q) => (
              <motion.button
                key={q.id}
                onClick={() => setSelectedQuality(q.id as any)}
                className={`w-full p-4 rounded-lg text-left transition-all border ${
                  selectedQuality === q.id
                    ? 'bg-cyan-500/20 border-cyan-500 text-white'
                    : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                }`}
                whileHover={{ scale: 1.02 }}
              >
                <p className="font-medium">{q.label}</p>
                <p className="text-sm text-slate-400">{q.size}</p>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* 格式与平台 */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <h3 className="text-white font-semibold mb-4">导出格式</h3>
          <div className="space-y-3">
            {[
              { name: 'MP4 (通用)', emoji: '📦' },
              { name: 'MOV (Mac优化)', emoji: '🎬' },
              { name: 'WebM (Web)', emoji: '🌐' },
            ].map((fmt) => (
              <motion.button
                key={fmt.name}
                className="w-full p-4 rounded-lg bg-slate-800 border border-slate-700 hover:border-slate-600 text-white text-left transition-all flex items-center gap-3"
                whileHover={{ scale: 1.02 }}
              >
                <span>{fmt.emoji}</span>
                <span>{fmt.name}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* 调整选项 */}
      <motion.div
        className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h3 className="text-white font-semibold mb-4">微调选项</h3>
        <div className="space-y-4">
          <div>
            <label className="text-slate-300 text-sm">字幕速度 ({98}%)</label>
            <input type="range" min="50" max="150" defaultValue="100" className="w-full mt-2" />
          </div>
          <div>
            <label className="text-slate-300 text-sm">BGM 音量 ({75}%)</label>
            <input type="range" min="0" max="100" defaultValue="75" className="w-full mt-2" />
          </div>
        </div>
      </motion.div>

      {/* 操作按钮 */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBackEdit}>
          ← 返回编辑
        </Button>
        <div className="flex gap-4">
          <Button variant="outline">
            <Download size={18} />
            下载预案
          </Button>
          <Button>
            <Download size={18} />
            导出视频
          </Button>
        </div>
      </div>
    </div>
  )
}
