import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, Play } from 'lucide-react'
import { useWorkflowStore } from '../../store/workflowStore'
import FileUploader from '../common/FileUploader'
import Button from '../common/Button'

interface StyleInputProps {
  onNext: () => void
}

export default function StyleInput({ onNext }: StyleInputProps) {
  const [videos, setVideos] = useState<File[]>([])
  const [videoMode, setVideoMode] = useState<'landscape' | 'portrait'>('landscape')
  const { setStyleVideos } = useWorkflowStore()

  const handleVideosUpload = (files: File[]) => {
    setVideos([...videos, ...files])
  }

  const handleNext = () => {
    setStyleVideos(videos, videoMode)
    onNext()
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">第一步：上传参考视频</h2>
        <p className="text-slate-400">上传 1-3 个你想学习的视频风格作为参考</p>
      </div>

      {/* 视频模式选择 */}
      <div className="mb-8 flex gap-4">
        {(['landscape', 'portrait'] as const).map((mode) => (
          <motion.button
            key={mode}
            onClick={() => setVideoMode(mode)}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              videoMode === mode
                ? 'bg-cyan-500/20 border border-cyan-500 text-cyan-300'
                : 'bg-slate-800 border border-slate-700 text-slate-400 hover:border-slate-600'
            }`}
            whileHover={{ scale: 1.05 }}
          >
            {mode === 'landscape' ? '📺 横屏 (16:9)' : '📱 竖屏 (9:16)'}
          </motion.button>
        ))}
      </div>

      {/* 上传区域 */}
      <FileUploader
        accept="video/*"
        maxSize={1024 * 1024 * 500}
        multiple
        onUpload={handleVideosUpload}
      />

      {/* 已上传视频列表 */}
      {videos.length > 0 && (
        <motion.div className="mt-8 space-y-3">
          <h3 className="text-white font-semibold mb-4">已上传视频 ({videos.length})</h3>
          {videos.map((video, idx) => (
            <motion.div
              key={idx}
              className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 flex items-center justify-between"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-center gap-3">
                <Play size={20} className="text-cyan-500" />
                <div>
                  <p className="text-white text-sm">{video.name}</p>
                  <p className="text-slate-400 text-xs">{(video.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button
                onClick={() => setVideos(videos.filter((_, i) => i !== idx))}
                className="text-slate-400 hover:text-red-400 transition"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* 操作按钮 */}
      <div className="mt-12 flex justify-between">
        <Button variant="outline" disabled>
          返回
        </Button>
        <Button
          onClick={handleNext}
          disabled={videos.length === 0}
        >
          下一步 →
        </Button>
      </div>
    </div>
  )
}
