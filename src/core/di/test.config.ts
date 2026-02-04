/**
 * Test configuration for Dependency Injection
 *
 * This file configures the DI container with test implementations (InMemory).
 * Use this in your test files instead of the production config.
 */

import { container } from "./container"
import { DOGS_DI_TOKENS } from "../domains/dogs/di/dogs.di"
import { InMemoryDogRepository , type DogRepository } from "../domains/dogs/repository/dogs.repository"
import { CreateDogUseCase } from "../domains/dogs/usecases/create-dog.usecase"
import { GetAllDogUseCase } from "../domains/dogs/usecases/get-all-dog.usecase"
import { GetDogByIdUseCase } from "../domains/dogs/usecases/get-dog-by-id.usecase"

export function configureTestDependencies() {
  // Register in-memory repository for tests
  let dogRepositoryInstance: InMemoryDogRepository | null = null
  container.register(DOGS_DI_TOKENS.DOG_REPOSITORY, () => {
    if (!dogRepositoryInstance) {
      dogRepositoryInstance = new InMemoryDogRepository()
    }
    return dogRepositoryInstance
  })

  // Register use cases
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

export function getTestRepository(): InMemoryDogRepository {
  return container.resolve<InMemoryDogRepository>(DOGS_DI_TOKENS.DOG_REPOSITORY)
}
