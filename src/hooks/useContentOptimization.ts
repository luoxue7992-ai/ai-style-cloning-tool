import { useState } from 'react'
import { contentService, OptimizedScript, ScriptSegment } from '../services/contentService'

interface UseContentOptimizationResult {
  loading: boolean
  error: Error | null
  videoId: string | null
  optimizedScript: OptimizedScript | null
  segments: ScriptSegment[] | null
  uploadVideo: (file: File) => Promise<void>
  optimizeScript: (script: string, mode?: 'aggressive' | 'balanced' | 'conservative') => Promise<void>
  detectSegments: (script: string) => Promise<void>
}

export const useContentOptimization = (): UseContentOptimizationResult => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [videoId, setVideoId] = useState<string | null>(null)
  const [optimizedScript, setOptimizedScript] = useState<OptimizedScript | null>(null)
  const [segments, setSegments] = useState<ScriptSegment[] | null>(null)

  const uploadVideo = async (file: File) => {
    setLoading(true)
    setError(null)
    try {
      const result = await contentService.uploadSourceVideo(file)
      setVideoId(result.data.video_id)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Upload failed'))
    } finally {
      setLoading(false)
    }
  }

  const optimizeScriptFn = async (
    script: string,
    mode: 'aggressive' | 'balanced' | 'conservative' = 'balanced'
  ) => {
    setLoading(true)
    setError(null)
    try {
      const result = await contentService.optimizeScript(script, mode)
      setOptimizedScript(result.data)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Optimization failed'))
    } finally {
      setLoading(false)
    }
  }

  const detectSegmentsFn = async (script: string) => {
    setLoading(true)
    setError(null)
    try {
      const result = await contentService.detectScriptSegments(script)
      setSegments(result.data)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Detection failed'))
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    error,
    videoId,
    optimizedScript,
    segments,
    uploadVideo,
    optimizeScript: optimizeScriptFn,
    detectSegments: detectSegmentsFn,
  }
}
