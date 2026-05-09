import { Router, Request, Response, NextFunction } from 'express'
import { styleAnalyzer } from '../services/styleAnalyzer.js'
import { AppError } from '../middleware/errorHandler.js'
import logger from '../utils/logger.js'

const router = Router()

/**
 * POST /api/style/analyze
 * Analyze video style characteristics
 */
router.post('/analyze', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { videoPath } = req.body

    if (!videoPath) {
      throw new AppError(400, 'Missing required field: videoPath')
    }

    const analysis = await styleAnalyzer.analyzeVideo(videoPath)
    res.json({
      success: true,
      data: analysis,
    })
  } catch (error) {
    next(error)
  }
})

/**
 * GET /api/style/:id
 * Get analyzed style by ID
 */
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params

    // Simulated retrieval - in production would fetch from database
    res.json({
      success: true,
      data: {
        id,
        message: 'Style pack not yet persisted (TODO: implement database)',
      },
    })
  } catch (error) {
    next(error)
  }
})

/**
 * POST /api/style/compare
 * Compare styles from multiple videos
 */
router.post('/compare', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { videoPaths } = req.body

    if (!Array.isArray(videoPaths) || videoPaths.length < 2) {
      throw new AppError(400, 'At least 2 video paths required for comparison')
    }

    const analyses = await Promise.all(
      videoPaths.map((path: string) => styleAnalyzer.analyzeVideo(path))
    )

    // Find common characteristics
    const comparison = {
      styles: analyses,
      commonFonts: this.findCommonFonts(analyses),
      commonEffects: this.findCommonEffects(analyses),
      averageColorGrade: this.averageColorGrades(analyses),
    }

    res.json({
      success: true,
      data: comparison,
    })
  } catch (error) {
    next(error)
  }
})

router.findCommonFonts = function (analyses: any[]) {
  const fontMap = new Map()
  analyses.forEach((analysis) => {
    analysis.fonts.forEach((font: any) => {
      const key = font.name
      fontMap.set(key, (fontMap.get(key) || 0) + 1)
    })
  })
  return Array.from(fontMap.entries())
    .filter(([name, count]) => count === analyses.length)
    .map(([name]) => name)
}

router.findCommonEffects = function (analyses: any[]) {
  const effectMap = new Map()
  analyses.forEach((analysis) => {
    analysis.effects.forEach((effect: any) => {
      const key = effect.name
      effectMap.set(key, (effectMap.get(key) || 0) + 1)
    })
  })
  return Array.from(effectMap.entries())
    .filter(([name, count]) => count === analyses.length)
    .map(([name]) => name)
}

router.averageColorGrades = function (analyses: any[]) {
  const grades = analyses.map((a: any) => a.colorGrade)
  return {
    colorTemperature:
      grades.reduce((sum: any, g: any) => sum + g.colorTemperature, 0) / grades.length,
    saturation: grades.reduce((sum: any, g: any) => sum + g.saturation, 0) / grades.length,
    contrast: grades.reduce((sum: any, g: any) => sum + g.contrast, 0) / grades.length,
  }
}

export default router
