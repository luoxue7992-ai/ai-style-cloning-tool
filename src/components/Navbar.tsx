import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function Navbar() {
  return (
    <motion.nav
      className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-lg sticky top-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
            <Sparkles size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">StyleClone AI</h1>
            <p className="text-xs text-slate-400">智能视频剪辑助手</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <a href="#" className="text-sm text-slate-400 hover:text-white transition">文档</a>
          <a href="#" className="text-sm text-slate-400 hover:text-white transition">社区</a>
        </div>
      </div>
    </motion.nav>
  )
}
