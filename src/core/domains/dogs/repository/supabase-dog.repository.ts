import { Dog, type DogBreed, type DogGender } from "../entity/dogs.entity"
import type { CreateDogInput } from "../validation/dogs.schema"
import { supabase } from "@/lib/supabase/supabaseClient"
import type { DogRepository } from "./dogs.repository"

export class SupabaseDogRepository implements DogRepository {
  async save(dog: CreateDogInput): Promise<Dog> {
    const dogData = {
      id: crypto.randomUUID(),
      name: dog.name,
      photoUrl: dog.photoUrl,
      breed: dog.breed as DogBreed,
      gender: dog.gender as DogGender,
      birthdate: dog.birthdate ? new Date(dog.birthdate) : null
    }
    const result = await supabase.from("Dogs").insert(dogData)

    return Dog.fromData(result.data as any)
  }

  async getAll(): Promise<Dog[]> {
    const { data } = await supabase.from("Dogs").select("*")
    return (data || []).map(d => Dog.fromData(d as any))
  }

  async getById(id: string): Promise<Dog | null> {
    const { data, error } = await supabase.from("Dogs").select("*").eq("id", id).single()
    if (error) {
      // TODO: log error
      return null
    }
    return Dog.fromData(data as any)
  }

  async existsByName(name: string): Promise<boolean> {
    const data = await supabase.from("Dogs").select("*").ilike("name", name)
    return (data.data ?? []).length > 0
  }
}
