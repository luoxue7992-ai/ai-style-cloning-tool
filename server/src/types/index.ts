export interface StyleAnalysisResult {
  id: string
  fonts: FontInfo[]
  effects: EffectInfo[]
  colorGrade: ColorGradeInfo
  audio: AudioInfo
  transitions: TransitionInfo[]
  metadata: VideoMetadata
}

export interface FontInfo {
  name: string
  size: number
  color: string
  position: { x: number; y: number }
  style: 'regular' | 'bold' | 'italic'
  shadow?: ShadowInfo
  stroke?: StrokeInfo
  confidence: number
}

export interface ShadowInfo {
  color: string
  blur: number
  offsetX: number
  offsetY: number
}

export interface StrokeInfo {
  color: string
  width: number
}

export interface EffectInfo {
  type: string
  name: string
  duration: number
  startTime: number
  parameters: Record<string, any>
  confidence: number
}

export interface ColorGradeInfo {
  lutFile?: string
  colorTemperature: number
  saturation: number
  contrast: number
  brightness: number
  highlights: number
  shadows: number
}

export interface AudioInfo {
  bpm: number
  emotionalTone: 'upbeat' | 'calm' | 'sad' | 'energetic'
  voiceToMusicRatio: number
  duration: number
}

export interface TransitionInfo {
  type: 'cut' | 'fade' | 'slide' | 'dissolve'
  duration: number
  position: number
}

export interface VideoMetadata {
  duration: number
  width: number
  height: number
  fps: number
  codec: string
}

export interface ScriptOptimizationResult {
  id: string
  original: string
  optimized: string
  segments: ScriptSegment[]
  redundancyRemoved: number
  estimatedDuration: number
}

export interface ScriptSegment {
  type: 'opening' | 'main' | 'highlight' | 'closing'
  content: string
  emotionalLevel: number
  suggestedEffects: string[]
  duration: number
  startTime: number
}

export interface VideoCompositionRequest {
  stylePackId: string
  sourceVideoUrl: string
  script: string
  outputFormat: 'landscape' | 'portrait'
  quality: '4k' | '1080p' | '720p'
}

export interface VideoCompositionResult {
  id: string
  status: 'processing' | 'completed' | 'failed'
  progress: number
  outputUrl?: string
  error?: string
}
