import { Dog, type DogBreed, type DogGender } from "../entity/dogs.entity"
import type { CreateDogInput } from "../validation/dogs.schema"

export interface DogRepository {
  save(dog: CreateDogInput): Promise<Dog>
  getAll(): Promise<Dog[]>
  getById(id: string): Promise<Dog | null>
  existsByName(name: string): Promise<boolean>
}

/**
 * In-memory implementation of DogRepository for testing purposes
 */
export class InMemoryDogRepository implements DogRepository {
  private dogs: Map<string, Dog> = new Map()

  async save(dog: CreateDogInput): Promise<Dog> {
    const newDog = Dog.fromData({
      id: crypto.randomUUID(),
      name: dog.name,
      photoUrl: dog.photoUrl,
      breed: dog.breed as DogBreed,
      gender: dog.gender as DogGender,
      birthdate: dog.birthdate ? new Date(dog.birthdate) : null
    })
    this.dogs.set(newDog.id, newDog)
    return newDog
  }

  async getAll(): Promise<Dog[]> {
    return Array.from(this.dogs.values())
  }

  async getById(id: string): Promise<Dog | null> {
    return this.dogs.get(id) ?? null
  }

  async existsByName(name: string): Promise<boolean> {
    return Array.from(this.dogs.values()).some(
      dog => dog.name.toLowerCase() === name.toLowerCase()
    )
  }

  // Helper methods for testing
  clear(): void {
    this.dogs.clear()
  }

  getDogs(): Dog[] {
    return Array.from(this.dogs.values())
  }
}
