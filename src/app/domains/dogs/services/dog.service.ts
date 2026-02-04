/**
 * Dog Service - Application Layer Adapter
 *
 * This service acts as an adapter between the presentation layer (Vue components/composables)
 * and the core domain layer (use cases).
 *
 * Benefits:
 * - Centralizes use case orchestration
 * - Provides a clean API for the presentation layer
 * - Hides dependency injection details from Vue components
 * - Makes testing easier (mock this service instead of individual use cases)
 */

import { container } from "@/core/di/container"
import { DOGS_DI_TOKENS } from "@/core/domains/dogs/di/dogs.di"
import type { CreateDogUseCase } from "@/core/domains/dogs/usecases/create-dog.usecase"
import type { GetAllDogUseCase } from "@/core/domains/dogs/usecases/get-all-dog.usecase"
import type { GetDogByIdUseCase } from "@/core/domains/dogs/usecases/get-dog-by-id.usecase"
import type { CreateDogInput } from "@/core/domains/dogs/validation/dogs.schema"
import type { Dog } from "@/core/domains/dogs/entity/dogs.entity"

export class DogService {
  private createDogUseCase: CreateDogUseCase
  private getAllDogUseCase: GetAllDogUseCase
  private getDogByIdUseCase: GetDogByIdUseCase

  constructor() {
    this.createDogUseCase = container.resolve<CreateDogUseCase>(DOGS_DI_TOKENS.CREATE_DOG_USE_CASE)
    this.getAllDogUseCase = container.resolve<GetAllDogUseCase>(DOGS_DI_TOKENS.GET_ALL_DOG_USE_CASE)
    this.getDogByIdUseCase = container.resolve<GetDogByIdUseCase>(DOGS_DI_TOKENS.GET_DOG_BY_ID_USE_CASE)
  }

  async createDog(input: CreateDogInput): Promise<Dog> {
    return await this.createDogUseCase.execute(input)
  }

  async getAllDogs(): Promise<Dog[]> {
    return await this.getAllDogUseCase.execute()
  }

  async getDogById(id: string): Promise<Dog | null> {
    return await this.getDogByIdUseCase.execute(id)
  }
}

// Export singleton instance
let dogServiceInstance: DogService | null = null

export function getDogService(): DogService {
  if (!dogServiceInstance) {
    dogServiceInstance = new DogService()
  }
  return dogServiceInstance
}
