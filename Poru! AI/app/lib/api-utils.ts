import { z } from "zod"

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public statusCode = 500,
    public details?: unknown,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

export function createErrorResponse(error: unknown) {
  console.error("[API] Error:", error)

  if (error instanceof ApiError) {
    return Response.json(
      {
        success: false,
        error: {
          code: error.code,
          message: error.message,
          details: error.details,
        },
      },
      { status: error.statusCode },
    )
  }

  if (error instanceof z.ZodError) {
    return Response.json(
      {
        success: false,
        error: {
          code: "VALIDATION_ERROR",
          message: "Request validation failed",
          details: error.errors,
        },
      },
      { status: 400 },
    )
  }

  if (error instanceof Error) {
    return Response.json(
      {
        success: false,
        error: {
          code: "INTERNAL_ERROR",
          message: error.message,
        },
      },
      { status: 500 },
    )
  }

  return Response.json(
    {
      success: false,
      error: {
        code: "UNKNOWN_ERROR",
        message: "An unexpected error occurred",
      },
    },
    { status: 500 },
  )
}

export function createSuccessResponse<T>(data: T, statusCode = 200): Response {
  return Response.json(
    {
      success: true,
      data,
      meta: {
        timestamp: Date.now(),
        requestId: `req-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      },
    },
    { status: statusCode },
  )
}

export async function validateRequest<T>(req: Request, schema: z.ZodSchema<T>): Promise<T> {
  try {
    const body = await req.json()
    return schema.parse(body)
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new ApiError("VALIDATION_ERROR", "Invalid request payload", 400, error.errors)
    }
    throw new ApiError("PARSE_ERROR", "Failed to parse request body", 400)
  }
}

export async function withRateLimit(key: string, limit = 10, windowSeconds = 60): Promise<boolean> {
  // For now, return true (rate limiting can be added with Redis)
  // This is a placeholder for future Redis-based rate limiting
  return true
}

export function logApiCall(endpoint: string, method: string, statusCode: number, duration: number): void {
  console.log(`[API] ${method} ${endpoint} - ${statusCode} (${duration}ms) - ${new Date().toISOString()}`)
}
