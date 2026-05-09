import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  disabled?: boolean
  variant?: 'primary' | 'outline'
}

export default function Button({ children, onClick, disabled = false, variant = 'primary' }: ButtonProps) {
  const baseClass = 'px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2'
  
  const variantClass = variant === 'primary'
    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-lg hover:shadow-cyan-500/50'
    : 'bg-slate-800 border border-slate-700 text-slate-300 hover:border-slate-600'

  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : ''

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClass} ${variantClass} ${disabledClass}`}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
    >
      {children}
    </motion.button>
  )
}
