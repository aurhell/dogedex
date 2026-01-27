import type { FormattedZorError } from "@/lib/zod/formatZodError"

export class DogAlreadyExistsError extends Error {
  constructor(public readonly issues: FormattedZorError[]) {
    super("This name already exists")
    this.name = "DOG_ALREADY_EXISTS"
  }
}

export class DogNotFoundError extends Error {
  constructor(id: string) {
    super(`Dog with id "${id}" not found`)
    this.name = "DOG_NOT_FOUND"
  }
}

export class DogValidationError extends Error {
  constructor(public readonly issues: FormattedZorError[]) {
    super("Invalid dog data")
    this.name = "DOG_VALIDATION_ERROR"
  }
}
