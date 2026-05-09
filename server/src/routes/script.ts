import { Router, Request, Response, NextFunction } from 'express'
import { scriptOptimizer } from '../services/scriptOptimizer.js'
import { AppError } from '../middleware/errorHandler.js'
import logger from '../utils/logger.js'

const router = Router()

/**
 * POST /api/script/optimize
 * Optimize script by removing redundancy and segmenting
 */
router.post('/optimize', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { script } = req.body

    if (!script || typeof script !== 'string') {
      throw new AppError(400, 'Invalid script provided')
    }

    const optimization = await scriptOptimizer.optimizeScript(script)

    res.json({
      success: true,
      data: optimization,
    })
  } catch (error) {
    next(error)
  }
})

/**
 * POST /api/script/analyze-emotions
 * Analyze emotional content in script
 */
router.post('/analyze-emotions', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { script } = req.body

    if (!script || typeof script !== 'string') {
      throw new AppError(400, 'Invalid script provided')
    }

    const lines = script.split('\n').filter((line) => line.trim())

    const emotionalAnalysis = lines.map((line, index) => {
      const emotionalScore = analyzeEmotion(line)
      return {
        lineNumber: index + 1,
        text: line,
        emotion: emotionalScore.emotion,
        score: emotionalScore.score,
        suggestedEffects: suggestEffects(emotionalScore),
      }
    })

    res.json({
      success: true,
      data: emotionalAnalysis,
    })
  } catch (error) {
    next(error)
  }
})

function analyzeEmotion(text: string): { emotion: string; score: number } {
  const emotions = {
    excited: ['amazing', 'incredible', 'wow', 'awesome', '太棒了', '厉害'],
    calm: ['simply', 'basically', 'actually', '平静', '简单'],
    sad: ['unfortunately', 'problem', 'issue', '遗憾', '问题'],
    neutral: [],
  }

  const textLower = text.toLowerCase()

  for (const [emotion, keywords] of Object.entries(emotions)) {
    if (keywords.some((keyword) => textLower.includes(keyword))) {
      return { emotion, score: 0.8 }
    }
  }

  return { emotion: 'neutral', score: 0.5 }
}

function suggestEffects(emotionalScore: any): string[] {
  const effectMap: Record<string, string[]> = {
    excited: ['zoom', 'shake', 'highlight'],
    calm: ['fade', 'slide', 'gentle-zoom'],
    sad: ['darken', 'slow-motion', 'music-sync'],
    neutral: ['cut', 'simple-transition'],
  }

  return effectMap[emotionalScore.emotion] || []
}

export default router
