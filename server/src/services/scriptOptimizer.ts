import { ScriptOptimizationResult, ScriptSegment } from '../types/index.js'
import logger from '../utils/logger.js'
import { v4 as uuidv4 } from 'uuid'

export class ScriptOptimizer {
  /**
   * Optimize script by removing redundancy and segmenting content
   */
  async optimizeScript(script: string): Promise<ScriptOptimizationResult> {
    const id = uuidv4()
    logger.info(`Starting script optimization`)

    try {
      // 1. Remove redundancy
      const optimized = this.removeRedundancy(script)
      const redundancyRate = 1 - optimized.length / script.length

      // 2. Segment script
      const segments = this.segmentScript(optimized)

      // 3. Calculate estimated duration
      const estimatedDuration = this.calculateDuration(segments)

      // 4. Annotate emotional levels and effects
      const annotatedSegments = this.annotateSegments(segments)

      const result: ScriptOptimizationResult = {
        id,
        original: script,
        optimized,
        segments: annotatedSegments,
        redundancyRemoved: Math.round(redundancyRate * 100),
        estimatedDuration,
      }

      logger.info(`Script optimization completed: ${result.redundancyRemoved}% redundancy removed`)
      return result
    } catch (error) {
      logger.error(`Error optimizing script: ${error}`)
      throw error
    }
  }

  private removeRedundancy(script: string): string {
    // Remove filler words and repeated phrases
    const fillers = [
      'um',
      'uh',
      'like',
      'you know',
      'basically',
      'actually',
      'seriously',
    ]

    let optimized = script
    fillers.forEach((filler) => {
      const regex = new RegExp(`\\b${filler}\\b`, 'gi')
      optimized = optimized.replace(regex, '')
    })

    // Remove multiple consecutive spaces
    optimized = optimized.replace(/\s+/g, ' ').trim()

    return optimized
  }
  
  private segmentScript(script: string): ScriptSegment[] {
    const sentences = script.split(/[。！？\n]/)
    const segments: ScriptSegment[] = []

    sentences.forEach((sentence, index) => {
      if (!sentence.trim()) return

      let type: ScriptSegment['type'] = 'main'
      if (index === 0) type = 'opening'
      if (index === sentences.length - 1) type = 'closing'

      segments.push({
        type,
        content: sentence.trim(),
        emotionalLevel: 0,
        suggestedEffects: [],
        duration: sentence.trim().split('').length / 4, // ~4 chars per second
        startTime: 0,
      })
    })

    // Calculate start times
    let currentTime = 0
    segments.forEach((segment) => {
      segment.startTime = currentTime
      currentTime += segment.duration
    })

    return segments
  }

  private calculateDuration(segments: ScriptSegment[]): number {
    return segments.reduce((total, seg) => total + seg.duration, 0)
  }

  private annotateSegments(segments: ScriptSegment[]): ScriptSegment[] {
    return segments.map((segment, index) => {
      // Simple emotional detection based on keywords
      const emotionalKeywords = {
        high: ['amazing', 'incredible', 'wow', 'awesome', 'fantastic', '太棒了', '太厉害了'],
        low: ['sad', 'unfortunately', 'problem', 'issue', '遗憾', '问题'],
      }

      let emotionalLevel = 0.5
      emotionalKeywords.high.forEach((keyword) => {
        if (segment.content.toLowerCase().includes(keyword)) emotionalLevel = 0.8
      })
      emotionalKeywords.low.forEach((keyword) => {
        if (segment.content.toLowerCase().includes(keyword)) emotionalLevel = 0.3
      })

      // Suggest effects based on type
      const suggestedEffects = []
      if (segment.type === 'opening') suggestedEffects.push('fade-in', 'title-animation')
      if (emotionalLevel > 0.7) suggestedEffects.push('emphasis', 'highlight')
      if (segment.type === 'closing') suggestedEffects.push('fade-out', 'end-card')

      return {
        ...segment,
        emotionalLevel,
        suggestedEffects,
      }
    })
  }
}

export const scriptOptimizer = new ScriptOptimizer()
