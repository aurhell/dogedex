import type { ZodError } from "zod"

export type FormattedZorError = {
  path: string,
  message: string
}

export const formatZodError = (error: ZodError): FormattedZorError[] => {
  return error.issues.map((issue) => {
    const path = issue.path.join(".")
    const message = issue.message

    return {
      path,
      message,
    }
  })
}
