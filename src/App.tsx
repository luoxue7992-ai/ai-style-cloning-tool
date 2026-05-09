import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import WorkflowStep from './components/WorkflowStep'
import StyleInput from './components/steps/StyleInput'
import ContentInput from './components/steps/ContentInput'
import Processing from './components/steps/Processing'
import Preview from './components/steps/Preview'
import { useWorkflowStore } from './store/workflowStore'

const steps = [
  { id: 1, name: '上传参考视频', icon: 'upload' },
  { id: 2, name: '上传原始素材', icon: 'video' },
  { id: 3, name: 'AI 处理中', icon: 'zap' },
  { id: 4, name: '预览与导出', icon: 'eye' },
]

export default function App() {
  const [currentStep, setCurrentStep] = useState(1)
  const { projectData } = useWorkflowStore()

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <StyleInput onNext={() => setCurrentStep(2)} />
      case 2:
        return <ContentInput onNext={() => setCurrentStep(3)} />
      case 3:
        return <Processing onComplete={() => setCurrentStep(4)} />
      case 4:
        return <Preview onBackEdit={() => setCurrentStep(2)} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navbar />
      
      <div className="container mx-auto px-4 py-12">
        {/* 进度条 */}
        <div className="mb-12">
          <div className="flex justify-between mb-8">
            {steps.map((step) => (
              <motion.div
                key={step.id}
                className={`flex items-center cursor-pointer ${
                  step.id <= currentStep ? 'opacity-100' : 'opacity-40'
                }`}
                onClick={() => step.id < currentStep && setCurrentStep(step.id)}
              >
                <WorkflowStep step={step} isActive={step.id === currentStep} isCompleted={step.id < currentStep} />
                {step.id < steps.length && (
                  <div className={`flex-1 h-1 mx-2 ${step.id < currentStep ? 'bg-cyan-500' : 'bg-slate-700'}`} />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* 内容区域 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStepContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
