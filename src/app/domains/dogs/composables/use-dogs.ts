import { useDogsStore } from "../stores/dogs.store"
import { InMemoryDogRepository } from "@/core/domains/dogs/repository/dogs.repository"
import { ref } from "vue"
import { GetAllDogUseCase } from "@/core/domains/dogs/usecases/get-all-dog.usecase"
import { GetDogByIdUseCase } from "@/core/domains/dogs/usecases/get-dog-by-id.usecase"
import { DogNotFoundError } from "@/core/domains/dogs/validation/dogs.errors"

const getAllDogsUseCase = new GetAllDogUseCase(new InMemoryDogRepository())
const getDogByIdUseCase = new GetDogByIdUseCase(new InMemoryDogRepository())

export const useDogs = () => {
  const store = useDogsStore()
  const errorMessage = ref("")

  const getAll = async () => {
    try {
      errorMessage.value = ""
      const dogs = await getAllDogsUseCase.execute()
      store.dogs = dogs
    } catch (err) {
      console.error(err)
      errorMessage.value = "Une erreur inconnue est survenue"
    }
  }

  const getOne = async (id: string) => {
    try {
      errorMessage.value = ""
      const dog = await getDogByIdUseCase.execute(id)
      if (dog) {
        store.dog = dog
      }
    }
    catch (err) {
      console.error(err)
      if (err instanceof DogNotFoundError) {
        errorMessage.value = "Chien introuvable"
      } else {
        errorMessage.value = "Une erreur inconnue est survenue"
      }
    }
  }

  return {
    getAll,
    getOne,
    errorMessage,
  }
}
