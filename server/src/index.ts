import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import logger from './utils/logger.js'
import { errorHandler } from './middleware/errorHandler.js'
import styleRoutes from './routes/style.js'
import scriptRoutes from './routes/script.js'
import videoRoutes from './routes/video.js'
import healthRoutes from './routes/health.js'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ limit: '50mb', extended: true }))

// Request logging middleware
app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`)
  next()
})

// Routes
app.use('/api/health', healthRoutes)
app.use('/api/style', styleRoutes)
app.use('/api/script', scriptRoutes)
app.use('/api/video', videoRoutes)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' })
})

// Error handler (must be last)
app.use(errorHandler)

// Start server
app.listen(PORT, () => {
  logger.info(`🚀 Server running at http://localhost:${PORT}`)
  logger.info(`📝 API docs at http://localhost:${PORT}/api/health`)
})

export default app
