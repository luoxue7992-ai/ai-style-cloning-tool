import { Router, Request, Response, NextFunction } from 'express'
import { videoComposer } from '../services/videoComposer.js'
import { AppError } from '../middleware/errorHandler.js'
import logger from '../utils/logger.js'

const router = Router()

/**
 * POST /api/video/compose
 * Compose new video with style from reference
 */
router.post('/compose', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { stylePackId, sourceVideoUrl, script, outputFormat, quality } = req.body

    if (!stylePackId || !sourceVideoUrl || !script || !outputFormat || !quality) {
      throw new AppError(
        400,
        'Missing required fields: stylePackId, sourceVideoUrl, script, outputFormat, quality'
      )
    }

    const composition = await videoComposer.composeVideo({
      stylePackId,
      sourceVideoUrl,
      script,
      outputFormat: outputFormat as 'landscape' | 'portrait',
      quality: quality as '4k' | '1080p' | '720p',
    })

    res.status(202).json({
      success: true,
      data: composition,
    })
  } catch (error) {
    next(error)
  }
})

/**
 * GET /api/video/status/:id
 * Get composition status
 */
router.get('/status/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params

    const status = await videoComposer.getCompositionStatus(id)

    if (!status) {
      throw new AppError(404, `Composition ${id} not found`)
    }

    res.json({
      success: true,
      data: status,
    })
  } catch (error) {
    next(error)
  }
})

/**
 * GET /api/video/download/:id
 * Download composed video
 */
router.get('/download/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params

    const status = await videoComposer.getCompositionStatus(id)

    if (!status) {
      throw new AppError(404, `Composition ${id} not found`)
    }

    if (status.status !== 'completed') {
      throw new AppError(400, `Composition is still ${status.status}`)
    }

    // In production, this would stream the actual video file
    res.json({
      success: true,
      message: 'Download initiated',
      videoId: id,
      // In production: res.download(videoPath)
    })
  } catch (error) {
    next(error)
  }
})

export default router
