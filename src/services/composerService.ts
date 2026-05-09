import { apiClient, ApiResponse } from './api'

export interface CompositionJob {
  job_id: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
  progress: number
  current_stage: string
  created_at: string
  updated_at: string
}

export interface ExportTask {
  export_id: string
  quality: '4k' | '1080p' | '720p'
  format: 'mp4' | 'mov' | 'webm'
  file_size: number
  download_url: string
  created_at: string
}

class ComposerService {
  async createCompositionJob(
    sourceVideoId: string,
    styleId: string,
    script: string,
    videoMode: 'landscape' | 'portrait'
  ): Promise<ApiResponse<CompositionJob>> {
    return apiClient.createCompositionJob({
      source_video_id: sourceVideoId,
      style_id: styleId,
      script,
      video_mode: videoMode,
    })
  }

  async getJobStatus(jobId: string): Promise<ApiResponse<CompositionJob>> {
    return apiClient.getCompositionStatus(jobId)
  }

  async getPreview(jobId: string): Promise<ApiResponse<{ preview_url: string; duration: number }>> {
    return apiClient.getCompositionPreview(jobId)
  }

  async exportVideo(
    jobId: string,
    quality: '4k' | '1080p' | '720p',
    format: 'mp4' | 'mov' | 'webm'
  ): Promise<ApiResponse<ExportTask>> {
    return apiClient.exportVideo(jobId, quality, format)
  }

  async downloadVideo(jobId: string, exportId: string): Promise<Blob> {
    return apiClient.downloadVideo(jobId, exportId)
  }
}

export const composerService = new ComposerService()
