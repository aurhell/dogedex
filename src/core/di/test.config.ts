/**
 * Test configuration for Dependency Injection
 *
 * This file configures the DI container with test implementations (InMemory).
 * Use this in your test files instead of the production config.
 */

import { container, DI_TOKENS } from './container'
import { InMemoryDogRepository } from '../domains/dogs/repository/dogs.repository'
import { CreateDogUseCase } from '../domains/dogs/usecases/create-dog.usecase'
import { GetAllDogUseCase } from '../domains/dogs/usecases/get-all-dog.usecase'
import { GetDogByIdUseCase } from '../domains/dogs/usecases/get-dog-by-id.usecase'
import type { DogRepository } from '../domains/dogs/repository/dogs.repository'

export function configureTestDependencies() {
  // Register in-memory repository for tests
  let dogRepositoryInstance: InMemoryDogRepository | null = null
  container.register(DI_TOKENS.DOG_REPOSITORY, () => {
    if (!dogRepositoryInstance) {
      dogRepositoryInstance = new InMemoryDogRepository()
    }
    return dogRepositoryInstance
  })

  // Register use cases
  container.register(DI_TOKENS.CREATE_DOG_USE_CASE, () => {
    const dogRepository = container.resolve<DogRepository>(DI_TOKENS.DOG_REPOSITORY)
    return new CreateDogUseCase(dogRepository)
  })

  container.register(DI_TOKENS.GET_ALL_DOG_USE_CASE, () => {
    const dogRepository = container.resolve<DogRepository>(DI_TOKENS.DOG_REPOSITORY)
    return new GetAllDogUseCase(dogRepository)
  })

  container.register(DI_TOKENS.GET_DOG_BY_ID_USE_CASE, () => {
    const dogRepository = container.resolve<DogRepository>(DI_TOKENS.DOG_REPOSITORY)
    return new GetDogByIdUseCase(dogRepository)
  })
}

export function getTestRepository(): InMemoryDogRepository {
  return container.resolve<InMemoryDogRepository>(DI_TOKENS.DOG_REPOSITORY)
}
