import { CreateDogUseCase } from "@/core/domains/dogs/usecases/create-dog.usecase"
import { useDogsStore } from "../stores/dogs.store"
import { InMemoryDogRepository } from "@/core/domains/dogs/repository/dogs.repository"
import { DogAlreadyExistsError, DogValidationError } from "@/core/domains/dogs/validation/dogs.errors"
import { reactive } from "vue"
import type { CreateDogInput } from "@/core/domains/dogs/validation/dogs.schema"

const createDogUseCase = new CreateDogUseCase(new InMemoryDogRepository())

export const useDogForm = () => {
  const store = useDogsStore()
  const errors = reactive<Partial<Record<keyof CreateDogInput, string>>>({})

  const resetErrors = () => {
    Object.keys(errors).forEach(key => delete errors[key as keyof CreateDogInput])
  }

  // TODO: type moi ça bien fdp
  const create = async (dog: any) => {
    try {
      resetErrors()
      await createDogUseCase.execute(dog)
      store.dogs.push(dog)
    } catch (err: any) {
      console.log(err)
      console.log("issues", err.issues)
      if (err instanceof DogValidationError) {
        err.issues.forEach(({ path, message }) => {
          errors[path as keyof CreateDogInput] = message
        })
      } else if (err instanceof DogAlreadyExistsError) {
        errors.name = err.issues[0].message
      } else {
        // errorMessages.value.push("Une erreur inconnue est survenue")
        console.error(err)
      }
    }
  }

  return {
    create,
    errors,
  }
}
