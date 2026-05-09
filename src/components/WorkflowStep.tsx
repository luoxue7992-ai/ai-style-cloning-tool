import { motion } from 'framer-motion'
import { Upload, Video, Zap, Eye, CheckCircle2 } from 'lucide-react'

interface StepProps {
  step: { id: number; name: string; icon: string }
  isActive: boolean
  isCompleted: boolean
}

const iconMap = {
  upload: Upload,
  video: Video,
  zap: Zap,
  eye: Eye,
}

export default function WorkflowStep({ step, isActive, isCompleted }: StepProps) {
  const Icon = iconMap[step.icon as keyof typeof iconMap]

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.div
        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
          isCompleted
            ? 'bg-emerald-500/20 border border-emerald-500'
            : isActive
            ? 'bg-cyan-500/20 border border-cyan-500 shadow-lg shadow-cyan-500/50'
            : 'bg-slate-800 border border-slate-700'
        }`}
        whileScale={isActive ? { scale: 1.1 } : { scale: 1 }}
      >
        {isCompleted ? (
          <CheckCircle2 size={24} className="text-emerald-500" />
        ) : (
          <Icon size={20} className={isActive ? 'text-cyan-500' : 'text-slate-400'} />
        )}
      </motion.div>
      <p className={`text-xs font-medium text-center ${isActive ? 'text-white' : 'text-slate-400'}`}>
        {step.name}
      </p>
    </div>
  )
}
