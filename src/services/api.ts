import axios, { AxiosInstance, AxiosError } from 'axios'

const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:8000/api'

interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
  timestamp: string
}

interface ApiError extends AxiosError {
  response?: {
    data: ApiResponse
    status: number
  }
}

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
      },
    })

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response.data,
      (error: ApiError) => {
        const message = error.response?.data?.message || error.message
        console.error('API Error:', message)
        return Promise.reject(error)
      }
    )
  }

  // Style Extraction APIs
  async uploadStyleVideos(files: File[], videoMode: 'landscape' | 'portrait') {
    const formData = new FormData()
    files.forEach((file) => formData.append('videos', file))
    formData.append('video_mode', videoMode)

    return this.client.post<any, ApiResponse>('/style/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  }

  async analyzeStyleVideos(videoIds: string[]) {
    return this.client.post<any, ApiResponse>('/style/analyze', { video_ids: videoIds })
  }

  async getStylePresets(styleId: string) {
    return this.client.get<any, ApiResponse>(`/style/${styleId}/presets`)
  }

  // Content Processing APIs
  async uploadSourceVideo(file: File) {
    const formData = new FormData()
    formData.append('video', file)

    return this.client.post<any, ApiResponse>('/content/upload-video', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  }

  async optimizeScript(script: string, mode: 'aggressive' | 'balanced' | 'conservative' = 'balanced') {
    return this.client.post<any, ApiResponse>('/content/optimize-script', {
      script,
      mode,
    })
  }

  async detectScriptSegments(script: string) {
    return this.client.post<any, ApiResponse>('/content/detect-segments', { script })
  }

  // Auto-Composition APIs
  async createCompositionJob(payload: {
    source_video_id: string
    style_id: string
    script: string
    video_mode: 'landscape' | 'portrait'
  }) {
    return this.client.post<any, ApiResponse>('/compose/create', payload)
  }

  async getCompositionStatus(jobId: string) {
    return this.client.get<any, ApiResponse>(`/compose/${jobId}/status`)
  }

  async getCompositionPreview(jobId: string) {
    return this.client.get<any, ApiResponse>(`/compose/${jobId}/preview`)
  }

  async exportVideo(jobId: string, quality: '4k' | '1080p' | '720p', format: 'mp4' | 'mov' | 'webm') {
    return this.client.post<any, ApiResponse>(`/compose/${jobId}/export`, {
      quality,
      format,
    })
  }

  // Download APIs
  async downloadVideo(jobId: string, exportId: string) {
    return this.client.get(`/downloads/${jobId}/${exportId}`, {
      responseType: 'blob',
    })
  }

  // Health check
  async healthCheck() {
    return this.client.get<any, ApiResponse>('/health')
  }
}

export const apiClient = new ApiClient()
export type { ApiResponse, ApiError }
