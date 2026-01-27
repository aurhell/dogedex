import type { Dog } from "@/core/domains/dogs/entity/dogs.entity"
import type { DogRepository } from "@/core/domains/dogs/repository/dogs.repository"

export class GetAllDogUseCase {
  constructor(private dogRepo: DogRepository) {}

  async execute(): Promise<Dog[]> {
    return await this.dogRepo.getAll()
  }
}
