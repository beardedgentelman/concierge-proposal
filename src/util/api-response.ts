import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

export const ApiResponse = {
  success<T>(data: T, status = 200) {
    return NextResponse.json({ success: true, data }, { status });
  },

  error(message: string, status = 400) {
    return NextResponse.json({ success: false, error: message }, { status });
  },

  validationError(error: ZodError) {
    const formatted = error.issues.map((e) => ({
      field: e.path.join('.'),
      message: e.message,
    }));
    return NextResponse.json(
      { success: false, error: 'Validation failed', details: formatted },
      { status: 400 },
    );
  },
};