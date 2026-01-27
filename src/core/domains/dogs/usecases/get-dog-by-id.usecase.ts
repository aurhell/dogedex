import type { Dog } from "@/core/domains/dogs/entity/dogs.entity"
import type { DogRepository } from "@/core/domains/dogs/repository/dogs.repository"
import { DogNotFoundError } from "../validation/dogs.errors"

export class GetDogByIdUseCase {
  constructor(private dogRepo: DogRepository) {}

  async execute(id: string): Promise<Dog | null> {
    const dog = await this.dogRepo.getById(id)

    if (!dog) {
      throw new DogNotFoundError(id)
    }

    return dog
  }
}
