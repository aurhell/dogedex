/**
 * Dogs Domain - Dependency Injection Configuration
 */

import { container } from "@/core/di/container"
import { SupabaseDogRepository } from "../repository/supabase-dog.repository"
import { CreateDogUseCase } from "../usecases/create-dog.usecase"
import { GetAllDogUseCase } from "../usecases/get-all-dog.usecase"
import { GetDogByIdUseCase } from "../usecases/get-dog-by-id.usecase"
import type { DogRepository } from "../repository/dogs.repository"

// DI Tokens for Dogs domain
export const DOGS_DI_TOKENS = {
  DOG_REPOSITORY: Symbol("DogRepository"),
  CREATE_DOG_USE_CASE: Symbol("CreateDogUseCase"),
  GET_ALL_DOG_USE_CASE: Symbol("GetAllDogUseCase"),
  GET_DOG_BY_ID_USE_CASE: Symbol("GetDogByIdUseCase"),
} as const

export function configureDogsDependencies() {
  // Repository (singleton)
  let dogRepositoryInstance: DogRepository | null = null
  container.register(DOGS_DI_TOKENS.DOG_REPOSITORY, () => {
    if (!dogRepositoryInstance) {
      dogRepositoryInstance = new SupabaseDogRepository()
    }
    return dogRepositoryInstance
  })

  // Use cases
  container.register(DOGS_DI_TOKENS.CREATE_DOG_USE_CASE, () => {
    const dogRepository = container.resolve<DogRepository>(DOGS_DI_TOKENS.DOG_REPOSITORY)
    return new CreateDogUseCase(dogRepository)
  })

  container.register(DOGS_DI_TOKENS.GET_ALL_DOG_USE_CASE, () => {
    const dogRepository = container.resolve<DogRepository>(DOGS_DI_TOKENS.DOG_REPOSITORY)
    return new GetAllDogUseCase(dogRepository)
  })

  container.register(DOGS_DI_TOKENS.GET_DOG_BY_ID_USE_CASE, () => {
    const dogRepository = container.resolve<DogRepository>(DOGS_DI_TOKENS.DOG_REPOSITORY)
    return new GetDogByIdUseCase(dogRepository)
  })
}
