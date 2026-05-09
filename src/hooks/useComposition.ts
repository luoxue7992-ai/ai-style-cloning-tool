import { useState, useEffect } from 'react'
import { composerService, CompositionJob, ExportTask } from '../services/composerService'

interface UseCompositionResult {
  loading: boolean
  error: Error | null
  job: CompositionJob | null
  exportTask: ExportTask | null
  createJob: (sourceVideoId: string, styleId: string, script: string, videoMode: 'landscape' | 'portrait') => Promise<void>
  pollJobStatus: (jobId: string) => void
  stopPolling: () => void
  exportVideo: (jobId: string, quality: '4k' | '1080p' | '720p', format: 'mp4' | 'mov' | 'webm') => Promise<void>
  downloadVideo: (jobId: string, exportId: string) => Promise<Blob>
}

export const useComposition = (): UseCompositionResult => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [job, setJob] = useState<CompositionJob | null>(null)
  const [exportTask, setExportTask] = useState<ExportTask | null>(null)
  const [polling, setPolling] = useState(false)
  const [pollInterval, setPollInterval] = useState<NodeJS.Timeout | null>(null)

  const createJob = async (
    sourceVideoId: string,
    styleId: string,
    script: string,
    videoMode: 'landscape' | 'portrait'
  ) => {
    setLoading(true)
    setError(null)
    try {
      const result = await composerService.createCompositionJob(sourceVideoId, styleId, script, videoMode)
      setJob(result.data)
      setPolling(true)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Job creation failed'))
    } finally {
      setLoading(false)
    }
  }

  const pollJobStatus = (jobId: string) => {
    if (pollInterval) clearInterval(pollInterval)

    const interval = setInterval(async () => {
      try {
        const result = await composerService.getJobStatus(jobId)
        setJob(result.data)

        if (result.data.status === 'completed' || result.data.status === 'failed') {
          setPolling(false)
          clearInterval(interval)
        }
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Status check failed'))
      }
    }, 3000)

    setPollInterval(interval)
  }

  const stopPolling = () => {
    if (pollInterval) clearInterval(pollInterval)
    setPolling(false)
  }

  const exportVideoFn = async (
    jobId: string,
    quality: '4k' | '1080p' | '720p',
    format: 'mp4' | 'mov' | 'webm'
  ) => {
    setLoading(true)
    setError(null)
    try {
      const result = await composerService.exportVideo(jobId, quality, format)
      setExportTask(result.data)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Export failed'))
    } finally {
      setLoading(false)
    }
  }

  const downloadVideoFn = async (jobId: string, exportId: string): Promise<Blob> => {
    try {
      return await composerService.downloadVideo(jobId, exportId)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Download failed'))
      throw err
    }
  }

  useEffect(() => {
    return () => {
      if (pollInterval) clearInterval(pollInterval)
    }
  }, [])

  return {
    loading,
    error,
    job,
    exportTask,
    createJob,
    pollJobStatus,
    stopPolling,
    exportVideo: exportVideoFn,
    downloadVideo: downloadVideoFn,
  }
}
