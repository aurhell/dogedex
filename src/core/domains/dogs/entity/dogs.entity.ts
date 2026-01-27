import type { DOG_GENDERS, DOG_BREEDS } from "./dogs.constants"

export type DogGender = (typeof DOG_GENDERS)[keyof typeof DOG_GENDERS]
export type DogBreed = (typeof DOG_BREEDS)[keyof typeof DOG_BREEDS]

export type Dog = {
  id: string
  name: string
  photoUrl: string | null
  breed: DogBreed | null
  gender: DogGender | null
  birthdate: Date | null
}
