import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, RotateCcw } from 'lucide-react'
import { useWorkflowStore } from '../../store/workflowStore'
import FileUploader from '../common/FileUploader'
import Button from '../common/Button'

interface ContentInputProps {
  onNext: () => void
}

export default function ContentInput({ onNext }: ContentInputProps) {
  const [sourceVideo, setSourceVideo] = useState<File | null>(null)
  const [script, setScript] = useState('')
  const { setContentData } = useWorkflowStore()

  const handleVideoUpload = (files: File[]) => {
    if (files.length > 0) {
      setSourceVideo(files[0])
    }
  }

  const handleNext = () => {
    if (sourceVideo && script.trim()) {
      setContentData(sourceVideo, script)
      onNext()
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">第二步：上传新素材</h2>
        <p className="text-slate-400">上传原始视频素材和文案，AI 将自动对齐并应用风格</p>
      </div>

      {/* 视频上传 */}
      <div className="mb-8">
        <h3 className="text-white font-semibold mb-4">原始视频素材</h3>
        {sourceVideo ? (
          <motion.div
            className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 flex items-center justify-between"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div>
              <p className="text-white">{sourceVideo.name}</p>
              <p className="text-slate-400 text-sm">{(sourceVideo.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            <button
              onClick={() => setSourceVideo(null)}
              className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition"
            >
              更换
            </button>
          </motion.div>
        ) : (
          <FileUploader
            accept="video/*"
            maxSize={1024 * 1024 * 500}
            onUpload={handleVideoUpload}
          />
        )}
      </div>

      {/* 文案输入 */}
      <div className="mb-8">
        <h3 className="text-white font-semibold mb-4">视频文案</h3>
        <motion.textarea
          value={script}
          onChange={(e) => setScript(e.target.value)}
          placeholder="粘贴你的视频文案或口播词...&#10;AI 将自动去重、精简、分段"
          className="w-full h-48 bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30 resize-none transition-all"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
        <p className="text-slate-400 text-sm mt-2">{script.length} 字符</p>
      </div>

      {/* 快速示例 */}
      <motion.div className="bg-slate-800/30 border border-slate-700 rounded-lg p-4 mb-8">
        <p className="text-slate-300 text-sm mb-3">💡 提示：文案越清晰，AI 对齐效果越好</p>
        <button
          onClick={() => setScript('大家好，今天给大家分享一个有趣的技巧。首先，我们需要准备好工具。其次，按照步骤一步步操作。最后，检查效果。感谢大家观看！')}
          className="text-cyan-400 hover:text-cyan-300 text-sm underline"
        >
          加载示例文案 →
        </button>
      </motion.div>

      {/* 操作按钮 */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={() => window.history.back()}>
          ← 返回
        </Button>
        <Button
          onClick={handleNext}
          disabled={!sourceVideo || !script.trim()}
        >
          开始 AI 处理 →
        </Button>
      </div>
    </div>
  )
}
