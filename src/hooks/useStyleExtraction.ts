import { useState } from 'react'
import { styleService, AnalysisResult } from '../services/styleService'

interface UseStyleExtractionResult {
  loading: boolean
  error: Error | null
  styleId: string | null
  presets: any | null
  uploadReferenceVideos: (files: File[], mode: 'landscape' | 'portrait') => Promise<void>
  analyzePresets: (videoIds: string[]) => Promise<void>
}

export const useStyleExtraction = (): UseStyleExtractionResult => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [styleId, setStyleId] = useState<string | null>(null)
  const [presets, setPresets] = useState<any | null>(null)

  const uploadReferenceVideos = async (files: File[], mode: 'landscape' | 'portrait') => {
    setLoading(true)
    setError(null)
    try {
      const result = await styleService.uploadReferenceVideos(files, mode)
      const { video_ids } = result.data
      await analyzePresets(video_ids)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Upload failed'))
    } finally {
      setLoading(false)
    }
  }

  const analyzePresets = async (videoIds: string[]) => {
    setLoading(true)
    setError(null)
    try {
      const result = await styleService.analyzeAndExtractPresets(videoIds)
      const { style_id, presets: extractedPresets } = result.data
      setStyleId(style_id)
      setPresets(extractedPresets)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Analysis failed'))
    } finally {
      setLoading(false)
    }
  }

  return { loading, error, styleId, presets, uploadReferenceVideos, analyzePresets }
}
