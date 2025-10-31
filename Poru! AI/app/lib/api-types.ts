export interface ApiRequest<T> {
  data: T
  timestamp: number
  version: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    code: string
    message: string
    details?: unknown
  }
  meta?: {
    timestamp: number
    requestId: string
    processingTimeMs: number
  }
}

export interface VentureGenerationRequest {
  idea: string
  context?: {
    industry?: string
    targetMarket?: string
    fundingStage?: string
  }
}

export interface LogoGenerationRequest {
  ventureName: string
  description?: string
  style?: "minimal" | "modern" | "bold"
  colors?: {
    primary: string
    secondary: string
  }
}

export interface MockupGenerationRequest {
  ventureName: string
  tagline?: string
  description?: string
  primaryColor?: string
  style?: "minimal" | "modern" | "bold"
}

export interface ProjectionsRequest {
  ventureName: string
  businessModel: string
  targetMarket?: string
  fundingAmount?: number
  assumptions?: {
    monthlyGrowthRate?: number
    churnRate?: number
    customerAcquisitionCost?: number
  }
}

export interface ChatRequest {
  message: string
  context: {
    ventureId: string
    brand: string
    summary: string
    targetAudience: string
    businessModel: string
    financials?: {
      currentRevenue?: number
      goal?: number
    }
  }
}
