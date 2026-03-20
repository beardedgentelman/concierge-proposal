import { NextRequest } from 'next/server';
import { z, ZodError, ZodSchema } from 'zod';

import { ApiResponse } from '@/util/api-response';

type RouteHandler = (
  request: NextRequest,
  context: { params: Promise<Record<string, string>> },
) => Promise<Response>;

export function withApiHandler(handler: RouteHandler): RouteHandler {
  return async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      if (error instanceof ZodError) {
        return ApiResponse.validationError(error);
      }
      console.error('API Error:', error);
      const message = error instanceof Error ? error.message : 'Internal server error';
      return ApiResponse.error(message, 500);
    }
  };
}

export async function validateBody<T extends ZodSchema>(
  request: NextRequest,
  schema: T,
): Promise<z.infer<T>> {
  const body = await request.json();
  return schema.parse(body);
}
