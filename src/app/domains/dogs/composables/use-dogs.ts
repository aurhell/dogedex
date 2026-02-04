/**
 * Dogs Composable
 *
 * Responsibilities:
 * - Orchestrating service calls
 * - Managing loading/error states for the UI
 * - Updating the store with fetched data
 *
 * NOT responsible for:
 * - Business logic (delegated to use cases)
 * - Direct repository access
 */

import { useDogsStore } from "../stores/dogs.store"
import { getDogService } from "../services/dog.service"
import { ref } from "vue"
import { DogNotFoundError } from "@/core/domains/dogs/validation/dogs.errors"

export const useDogs = () => {
  const store = useDogsStore()
  const dogService = getDogService()
  const errorMessage = ref("")

  const getAll = async () => {
    try {
      errorMessage.value = ""
      const dogs = await dogService.getAllDogs()
      store.dogs = dogs
    } catch (err) {
      console.error("Error fetching all dogs:", err)
      errorMessage.value = "Une erreur inconnue est survenue"
    }
  }

  const getOne = async (id: string) => {
    try {
      errorMessage.value = ""
      const dog = await dogService.getDogById(id)
      if (dog) {
        store.dog = dog
      }
    } catch (err) {
      console.error("Error fetching dog:", err)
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
