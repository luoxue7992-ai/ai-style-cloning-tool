import { apiClient, ApiResponse } from './api'

export interface StylePreset {
  font_family: string
  font_size: number
  font_color: string
  font_stroke: boolean
  font_shadow: boolean
  position: { x: number; y: number }
  transition_type: string
  color_grade: string
  bpm: number
  emotion: string
  bgm_volume: number
}

export interface AnalysisResult {
  style_id: string
  created_at: string
  video_count: number
  presets: StylePreset
  confidence: number
}

class StyleService {
  async uploadReferenceVideos(
    files: File[],
    videoMode: 'landscape' | 'portrait'
  ): Promise<ApiResponse<{ video_ids: string[] }>> {
    return apiClient.uploadStyleVideos(files, videoMode)
  }

  async analyzeAndExtractPresets(
    videoIds: string[]
  ): Promise<ApiResponse<AnalysisResult>> {
    return apiClient.analyzeStyleVideos(videoIds)
  }

  async getStylePresets(styleId: string): Promise<ApiResponse<StylePreset>> {
    return apiClient.getStylePresets(styleId)
  }
}

export const styleService = new StyleService()
