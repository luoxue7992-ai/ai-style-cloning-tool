import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: '1.0.0',
  })
})

router.get('/ready', (req, res) => {
  // Check if all services are ready
  const ready = {
    api: true,
    database: false, // TODO: implement
    cache: false, // TODO: implement
  }

  const allReady = Object.values(ready).every((v) => v)
  res.status(allReady ? 200 : 503).json({
    ready: allReady,
    services: ready,
  })
})

export default router
