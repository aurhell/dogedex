import type { Dog, DogBreed, DogGender } from "../entity/dogs.entity"
import type { CreateDogInput } from "../validation/dogs.schema"
import { supabase } from "@/lib/supabase/supabaseClient"

export interface DogRepository {
  save(dog: CreateDogInput): Promise<Dog>
  getAll(): Promise<Dog[]>
  getById(id: string): Promise<Dog | null>
  // update(dog: Dog): Promise<Dog>
  // delete(id: string): Promise<void>
  existsByName(name: string): Promise<boolean>
  // getByBreed(breed: string): Promise<Dog[]>
}

//TODO: extends BaseRepository to be back-end agnostic
export class InMemoryDogRepository implements DogRepository {

  async save(dog: CreateDogInput): Promise<Dog> {
    const newDog: Dog = {
      ...dog,
      id: crypto.randomUUID(),
      photoUrl: dog.photoUrl,
      breed: dog.breed as DogBreed,
      gender: dog.gender as DogGender,
      birthdate: dog.birthdate ? new Date(dog.birthdate) : null
    }
    const result = await supabase.from("Dogs").insert(newDog)

    return result.data as unknown as Dog
  }

  async getAll(): Promise<Dog[]> {
    const data = await supabase.from("Dogs").select("*")
    return data.data as Dog[]
  }
  // getById(id: string): Promise<Dog | null> {
  //   throw new Error("Method not implemented.")
  // }
  // update(dog: Dog): Promise<Dog> {
  //   throw new Error("Method not implemented.")
  // }
  // delete(id: string): Promise<void> {
  //   throw new Error("Method not implemented.")
  // }

  async getById(id: string): Promise<Dog | null> {
    const { data, error } = await supabase.from("Dogs").select("*").eq("id", id).single()
    if (error) {
      // TODO: log error
      return null
    }
    return data as Dog
  }

  async existsByName(name: string): Promise<boolean> {
    const data = await supabase.from("Dogs").select("*").ilike("name", name)
    return (data.data ?? []).length > 0
  }
  // getByBreed(breed: string): Promise<Dog[]> {
  //   throw new Error("Method not implemented.")
  // }
}
