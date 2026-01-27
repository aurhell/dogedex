import type { Dog } from "@/core/domains/dogs/entity/dogs.entity"
import type { DogRepository } from "@/core/domains/dogs/repository/dogs.repository"
import { DogAlreadyExistsError, DogValidationError } from "../validation/dogs.errors"
import { CreateDogSchema, type CreateDogInput } from "../validation/dogs.schema"
import { parseOrThrow } from "@/lib/zod/parseOrThrow"

export class CreateDogUseCase {
  constructor(private dogRepo: DogRepository) {}

  async execute(dog: CreateDogInput): Promise<Dog> {
    console.log("Creating dog with data:", dog)
    const data = parseOrThrow(CreateDogSchema, dog, DogValidationError)

    const alreadyExists = await this.dogRepo.existsByName(data.name)
    if (alreadyExists) throw new DogAlreadyExistsError([{ path: "name", message: "Ce nom existe déjà" }])

    return await this.dogRepo.save(dog)
  }
}
