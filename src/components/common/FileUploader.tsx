import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Upload, AlertCircle } from 'lucide-react'

interface FileUploaderProps {
  accept: string
  maxSize: number
  multiple?: boolean
  onUpload: (files: File[]) => void
}

export default function FileUploader({ accept, maxSize, multiple = false, onUpload }: FileUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    const files = Array.from(e.dataTransfer.files).filter(
      f => f.size <= maxSize
    )
    
    if (files.length === 0 && e.dataTransfer.files.length > 0) {
      alert('文件过大或格式不支持')
      return
    }
    
    onUpload(files)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      onUpload(Array.from(e.target.files))
    }
  }

  return (
    <motion.div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className="border-2 border-dashed border-slate-700 rounded-lg p-12 text-center cursor-pointer hover:border-cyan-500 transition-colors bg-slate-800/20"
      whileHover={{ scale: 1.02 }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        className="hidden"
      />
      
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mb-4"
      >
        <Upload size={32} className="mx-auto text-cyan-400" />
      </motion.div>
      
      <h3 className="text-white font-semibold mb-2">点击或拖拽上传</h3>
      <p className="text-slate-400 text-sm">
        最大文件大小：{(maxSize / 1024 / 1024).toFixed(0)} MB
      </p>
    </motion.div>
  )
}
