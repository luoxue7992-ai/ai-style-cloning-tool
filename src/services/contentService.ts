import { apiClient, ApiResponse } from './api'

export interface OptimizedScript {
  original: string
  optimized: string
  removed_redundancy: number
  removed_count: number
}

export interface ScriptSegment {
  text: string
  type: 'opening' | 'point' | 'summary' | 'closing'
  emotion: 'positive' | 'neutral' | 'negative'
  start_time?: number
  end_time?: number
}

class ContentService {
  async uploadSourceVideo(file: File): Promise<ApiResponse<{ video_id: string; duration: number }>> {
    return apiClient.uploadSourceVideo(file)
  }

  async optimizeScript(
    script: string,
    mode: 'aggressive' | 'balanced' | 'conservative' = 'balanced'
  ): Promise<ApiResponse<OptimizedScript>> {
    return apiClient.optimizeScript(script, mode)
  }

  async detectScriptSegments(script: string): Promise<ApiResponse<ScriptSegment[]>> {
    return apiClient.detectScriptSegments(script)
  }
}

export const contentService = new ContentService()
