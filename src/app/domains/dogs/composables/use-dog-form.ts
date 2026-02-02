/**
 * Dog Form Composable
 *
 * Responsibilities:
 * - Form state management (errors)
 * - Calling the service layer
 * - Handling error presentation
 *
 * NOT responsible for:
 * - Business logic (delegated to use cases)
 * - Direct repository access
 * - Global state management (store should be updated elsewhere)
 */

import { getDogService } from "../services/dog.service"
import { DogAlreadyExistsError, DogValidationError } from "@/core/domains/dogs/validation/dogs.errors"
import { reactive } from "vue"
import type { CreateDogInput } from "@/core/domains/dogs/validation/dogs.schema"
import type { Dog } from "@/core/domains/dogs/entity/dogs.entity"

export const useDogForm = () => {
  const dogService = getDogService()
  const errors = reactive<Partial<Record<keyof CreateDogInput, string>>>({})

  const resetErrors = () => {
    Object.keys(errors).forEach(key => delete errors[key as keyof CreateDogInput])
  }

  const create = async (dog: CreateDogInput): Promise<Dog | null> => {
    try {
      resetErrors()
      const createdDog = await dogService.createDog(dog)
      return createdDog
    } catch (err: any) {
      if (err instanceof DogValidationError) {
        err.issues.forEach(({ path, message }) => {
          errors[path as keyof CreateDogInput] = message
        })
      } else if (err instanceof DogAlreadyExistsError) {
        errors.name = err.issues[0].message
      } else {
        console.error("Unknown error while creating dog:", err)
      }
      return null
    }
  }

  return {
    create,
    errors,
  }
}
