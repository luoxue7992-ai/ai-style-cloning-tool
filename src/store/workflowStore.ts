import { create } from 'zustand'

interface ProjectData {
  styleVideos: File[]
  videoMode: 'landscape' | 'portrait'
  sourceVideo: File | null
  script: string
  processedVideo: Blob | null
  stylePresets: any | null
}

interface WorkflowStore {
  projectData: ProjectData
  setStyleVideos: (videos: File[], mode: 'landscape' | 'portrait') => void
  setContentData: (video: File, script: string) => void
  setProcessedVideo: (blob: Blob) => void
  reset: () => void
}

const initialState: ProjectData = {
  styleVideos: [],
  videoMode: 'landscape',
  sourceVideo: null,
  script: '',
  processedVideo: null,
  stylePresets: null,
}

export const useWorkflowStore = create<WorkflowStore>((set) => ({
  projectData: initialState,
  
  setStyleVideos: (videos, mode) => set((state) => ({
    projectData: { ...state.projectData, styleVideos: videos, videoMode: mode }
  })),
  
  setContentData: (video, script) => set((state) => ({
    projectData: { ...state.projectData, sourceVideo: video, script }
  })),
  
  setProcessedVideo: (blob) => set((state) => ({
    projectData: { ...state.projectData, processedVideo: blob }
  })),
  
  reset: () => set({ projectData: initialState }),
}))
