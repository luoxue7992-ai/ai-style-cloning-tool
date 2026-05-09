import { VideoCompositionRequest, VideoCompositionResult } from '../types/index.js'
import logger from '../utils/logger.js'
import { v4 as uuidv4 } from 'uuid'

export class VideoComposer {
  private activeCompositions: Map<string, VideoCompositionResult> = new Map()

  /**
   * Compose video with style from reference and new content
   */
  async composeVideo(request: VideoCompositionRequest): Promise<VideoCompositionResult> {
    const id = uuidv4()
    logger.info(`Starting video composition: ${id}`)

    const result: VideoCompositionResult = {
      id,
      status: 'processing',
      progress: 0,
    }

    this.activeCompositions.set(id, result)

    // Simulate asynchronous composition process
    this.simulateComposition(id, request).catch((error) => {
      logger.error(`Composition error: ${error}`)
      const comp = this.activeCompositions.get(id)
      if (comp) {
        comp.status = 'failed'
        comp.error = error.message
      }
    })

    return result
  }

  async getCompositionStatus(id: string): Promise<VideoCompositionResult | null> {
    return this.activeCompositions.get(id) || null
  }

  private async simulateComposition(
    id: string,
    request: VideoCompositionRequest
  ): Promise<void> {
    const composition = this.activeCompositions.get(id)!
    const steps = [
      { name: 'Loading style pack', duration: 2000, progress: 20 },
      { name: 'Processing source video', duration: 3000, progress: 40 },
      { name: 'Applying style transformations', duration: 4000, progress: 60 },
      { name: 'Rendering output', duration: 3000, progress: 80 },
      { name: 'Finalizing', duration: 1000, progress: 100 },
    ]

    for (const step of steps) {
      await new Promise((resolve) => setTimeout(resolve, step.duration))
      composition.progress = step.progress
      logger.info(`[${id}] ${step.name} - Progress: ${step.progress}%`)
    }

    composition.status = 'completed'
    composition.outputUrl = `/api/video/download/${id}`
    logger.info(`Composition completed: ${id}`)
  }
}

export const videoComposer = new VideoComposer()
