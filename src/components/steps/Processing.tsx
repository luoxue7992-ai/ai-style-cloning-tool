import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Zap, CheckCircle2 } from 'lucide-react'

interface ProcessingProps {
  onComplete: () => void
}

const stages = [
  { name: '分析参考视频风格...', duration: 2000 },
  { name: '文案去重与精简...', duration: 1500 },
  { name: '匹配素材与节奏...', duration: 2000 },
  { name: '应用样式预设...', duration: 1500 },
  { name: '生成最终视频...', duration: 2000 },
]

export default function Processing({ onComplete }: ProcessingProps) {
  const [completedStages, setCompletedStages] = useState(0)

  useEffect(() => {
    let currentStage = 0
    const timers: NodeJS.Timeout[] = []

    const processStage = () => {
      if (currentStage < stages.length) {
        timers.push(
          setTimeout(() => {
            setCompletedStages(currentStage + 1)
            currentStage++
            processStage()
          }, stages[currentStage].duration)
        )
      } else {
        setTimeout(onComplete, 1000)
      }
    }

    processStage()

    return () => timers.forEach(timer => clearTimeout(timer))
  }, [onComplete])

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-2">AI 正在处理中...</h2>
        <p className="text-slate-400">通常需要 2-5 分钟，请耐心等待</p>
      </div>

      {/* 处理进度 */}
      <div className="space-y-4">
        {stages.map((stage, idx) => (
          <motion.div
            key={idx}
            className={`p-4 rounded-lg flex items-center gap-4 transition-all ${
              idx < completedStages
                ? 'bg-emerald-500/10 border border-emerald-500/30'
                : idx === completedStages
                ? 'bg-cyan-500/10 border border-cyan-500/30'
                : 'bg-slate-800/50 border border-slate-700'
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div>
              {idx < completedStages ? (
                <CheckCircle2 size={24} className="text-emerald-500" />
              ) : idx === completedStages ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                >
                  <Zap size={24} className="text-cyan-500" />
                </motion.div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-slate-700" />
              )}
            </div>
            <span
              className={`text-sm font-medium ${
                idx <= completedStages ? 'text-white' : 'text-slate-400'
              }`}
            >
              {stage.name}
            </span>
          </motion.div>
        ))}
      </div>

      {/* 实时日志 */}
      <motion.div
        className="mt-8 bg-slate-900 border border-slate-800 rounded-lg p-4 h-40 overflow-y-auto font-mono text-xs text-slate-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <p>$ ai-style-cloning init</p>
        <p className="text-cyan-400">→ Loading style pack...</p>
        <p className="text-emerald-400">✓ 3 reference videos analyzed</p>
        <p className="text-cyan-400">→ Optimizing script...</p>
        <p className="text-emerald-400">✓ Redundancy removed: 15%</p>
        {completedStages > 1 && <p className="text-cyan-400">→ Matching footage to script...</p>}
        {completedStages > 2 && <p className="text-emerald-400">✓ 24 clips synced</p>}
        {completedStages > 3 && <p className="text-cyan-400">→ Applying style presets...</p>}
        {completedStages > 4 && <p className="text-emerald-400">✓ Rendering final video...</p>}
      </motion.div>
    </div>
  )
}
