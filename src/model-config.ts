// Model configuration for Dheyo AI generations
// Adapted for Google Sheets environment

export interface ModelMediaConfig {
  acceptsMixedMedia: boolean
  images: number
  videos: number
}

export interface ModelTypeEntry {
  type: 'text-to-video' | 'image-to-video' | 'text-to-image' | 'image-to-image' | 'character-edit' | 'multi-image-to-video' | 'lipsync' | 'image-enhancement' | 'face-swap'
  is_active: boolean
}

export interface ModelConfig {
  id: string
  name: string // technical name used for API submission
  display_name: string // human-readable name
  provider: string
  output_type: 'video' | 'image'
  model_type: ModelTypeEntry[]
  description: string
  supported_fields: { [key: string]: string }
  metadata?: { [key: string]: any }
  queue_name?: string
  max_concurrent?: number
  is_active: boolean
  is_disabled?: boolean
  supported_resolutions: string[]
  advanced_options?: string[]
  media?: { [key: string]: ModelMediaConfig }
}

const DEFAULT_VIDEO_FIELDS: { [key: string]: string } = {
  fps: 'integer',
  height: 'integer',
  negative_prompt: 'string',
  num_frames: 'integer',
  prompt: 'string',
  width: 'integer'
}

const DEFAULT_IMAGE_FIELDS: { [key: string]: string } = {
  height: 'integer',
  prompt: 'string',
  negative_prompt: 'string',
  width: 'integer'
}

export const MODEL_CONFIGS: ModelConfig[] = [
  {
    id: 'uuid-wan-t2v-turbo',
    name: 'fal-ai/wan/v2.2-a14b/text-to-video/turbo',
    display_name: 'Wan 2.2 T2V Turbo',
    provider: 'fal-ai',
    output_type: 'video',
    model_type: [{ type: 'text-to-video', is_active: true }],
    description: 'Text to Video Generation Model',
    supported_fields: { ...DEFAULT_VIDEO_FIELDS },
    metadata: {},
    queue_name: 'generation_queue_fal',
    max_concurrent: 1,
    is_active: true,
    supported_resolutions: ['480p', '720p'],
    advanced_options: ['negative_prompt', 'guidance_scale', 'steps']
  },
  {
    id: 'uuid-wan-i2v-turbo',
    name: 'fal-ai/wan/v2.2-a14b/image-to-video/turbo',
    display_name: 'Wan 2.2 I2V Turbo',
    provider: 'fal-ai',
    output_type: 'video',
    model_type: [{ type: 'image-to-video', is_active: true }],
    description: 'Image to Video Generation Model',
    supported_fields: { ...DEFAULT_VIDEO_FIELDS },
    metadata: {},
    queue_name: 'generation_queue_fal',
    max_concurrent: 1,
    is_active: true,
    supported_resolutions: ['480p', '720p'],
    advanced_options: ['negative_prompt', 'guidance_scale', 'steps'],
    media: {
      video: {
        acceptsMixedMedia: false,
        images: 1,
        videos: 0
      }
    }
  },
  {
    id: 'uuid-veo-3.0-fast-preview',
    name: 'veo-3.0-fast-generate-preview',
    display_name: 'Veo 3.0 Fast Preview',
    provider: 'veo',
    output_type: 'video',
    model_type: [
      { type: 'text-to-video', is_active: true },
      { type: 'image-to-video', is_active: true }
    ],
    description: 'Supports both Text-to-Video and Image-to-Video Generation',
    supported_fields: { ...DEFAULT_VIDEO_FIELDS },
    metadata: {},
    queue_name: 'generation_queue_veo',
    max_concurrent: 1,
    is_active: true,
    supported_resolutions: ['480p', '720p'],
    advanced_options: ['negative_prompt'],
    media: {
      video: {
        acceptsMixedMedia: false,
        images: 1,
        videos: 0
      }
    }
  },
  {
    id: '8ca1099b-7839-4998-a54f-cb815dc0e323',
    name: 'gemini-2.5-flash-image-preview',
    display_name: 'Gemini 2.5 Flash Image Preview',
    provider: 'Google',
    output_type: 'image',
    model_type: [
      { type: 'text-to-image', is_active: true },
      { type: 'image-to-image', is_active: true }
    ],
    description: 'Google Gemini Nano Banana image generation model',
    supported_fields: { ...DEFAULT_IMAGE_FIELDS },
    metadata: {},
    queue_name: 'generation_queue_gemini',
    max_concurrent: 1,
    is_active: true,
    supported_resolutions: ['480p', '720p'],
    advanced_options: ['negative_prompt'],
    media: {
      image: {
        acceptsMixedMedia: true,
        images: 1,
        videos: 0
      }
    }
  },
  {
    id: 'gemini-3-pro-image-preview',
    name: 'gemini-3-pro-image-preview',
    display_name: 'Nano Banana Pro (Gemini 3 Pro)',
    provider: 'Google',
    output_type: 'image',
    model_type: [
      { type: 'text-to-image', is_active: true },
      { type: 'image-to-image', is_active: true }
    ],
    description: 'Google Gemini 3 Pro Image generation model with advanced capabilities',
    supported_fields: { ...DEFAULT_IMAGE_FIELDS },
    metadata: {},
    queue_name: 'generation_queue_gemini',
    max_concurrent: 1,
    is_active: true,
    supported_resolutions: ['480p', '720p', '1080p', '4k'],
    advanced_options: ['negative_prompt'],
    media: {
      image: {
        acceptsMixedMedia: true,
        images: 14,
        videos: 0
      }
    }
  },
  // Add more models as needed...
]

// Helper functions
export const getEnabledModels = (): ModelConfig[] => {
  return MODEL_CONFIGS.filter(model => model.is_active && !model.is_disabled)
}

export const getDefaultModel = (): ModelConfig => {
  return getEnabledModels()[0] || MODEL_CONFIGS[0]
}

export const getModelsByType = (type: 'video' | 'image'): ModelConfig[] => {
  return getEnabledModels().filter(model => model.output_type === type)
}

export const getDefaultModelByType = (type: 'video' | 'image'): ModelConfig => {
  const typeModels = getModelsByType(type)
  const preferredName = type === 'video'
    ? 'veo-3.0-fast-generate-preview'
    : 'gemini-2.5-flash-image-preview'
  return typeModels.find(model => model.name === preferredName) || typeModels[0] || getDefaultModel()
}

export const getModelById = (id: string): ModelConfig | undefined => {
  return MODEL_CONFIGS.find(model => model.id === id)
}

export const getModelByName = (name: string): ModelConfig | undefined => {
  return MODEL_CONFIGS.find(model => model.name === name)
}

export const getModelByIdentifier = (identifier: string): ModelConfig | undefined => {
  return getModelById(identifier) || getModelByName(identifier)
}

export const getOperationType = (model: ModelConfig, hasImages: boolean = false): string => {
  const operationTypes = model.model_type.filter(t => t.is_active).map(t => t.type)
  
  if (operationTypes.length === 1) {
    return operationTypes[0]
  }
  
  // Determine based on input
  if (model.output_type === 'video') {
    return hasImages ? 'image-to-video' : 'text-to-video'
  } else {
    return hasImages ? 'image-to-image' : 'text-to-image'
  }
}

// Build generation request helper
export interface GenerationRequest {
  model: string
  generation_type: string
  prompt: string
  width?: number
  height?: number
  resolution?: number
  aspect_ratio?: string
  keep_aspect_ratio?: boolean
  num_frames?: number
  fps?: number
  negative_prompt?: string
  n?: number
  title?: string
  sequence_id?: string
  upload_ids?: string[]
  [key: string]: any
}

export const buildGenerationRequest = (
  model: ModelConfig,
  prompt: string,
  options: Partial<GenerationRequest> = {}
): GenerationRequest => {
  // Determine generation type
  const hasImages = options.upload_ids && options.upload_ids.length > 0
  const generationType = getOperationType(model, hasImages)

  const request: GenerationRequest = {
    model: model.name,
    generation_type: generationType,
    prompt,
    title: prompt.substring(0, 100),
    n: 1,
    upload_ids: [],
    keep_aspect_ratio: true,
    ...options
  }
  
  // Set defaults based on output type
  if (model.output_type === 'video') {
    request.width = request.width || 1280
    request.height = request.height || 720
    request.resolution = request.resolution || 720
    request.aspect_ratio = request.aspect_ratio || '16:9'
    request.num_frames = request.num_frames || 81
    request.fps = request.fps || 24
  } else {
    request.width = request.width || 1280
    request.height = request.height || 720
    request.resolution = request.resolution || 720
    request.aspect_ratio = request.aspect_ratio || '16:9'
  }
  
  return request
}
