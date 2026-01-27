import type { ZodSchema } from "zod"
import { formatZodError } from "./formatZodError"

type Constructor<T extends Error> = new (issues: any) => T

export function parseOrThrow<TOutput, TError extends Error>(
  schema: ZodSchema<TOutput>,
  data: unknown,
  ErrorClass: Constructor<TError>
): TOutput {
  const result = schema.safeParse(data)

  if (!result.success) {
    const formatted = formatZodError(result.error)
    console.error("Zod validation error:", formatted)
    throw new ErrorClass(formatted)
  }

  return result.data
}
