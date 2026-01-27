import { z } from "zod"

export const createEnum = <T extends readonly string[]>(values: T) =>
  z.enum(values as unknown as [string, ...string[]])
