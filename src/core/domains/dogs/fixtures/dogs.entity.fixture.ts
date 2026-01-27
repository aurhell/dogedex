import type { Dog } from "../entity/dogs.entity"

import { DOG_GENDERS_VALUES, DOG_BREEDS_VALUES } from "../entity/dogs.constants"
import type { CreateDogInput } from "../validation/dogs.schema"

export const fullDog = {
  id: "abc123",
  name: "Cammy",
  photoUrl: "https://example.com/dog.jpg",
  breed: DOG_BREEDS_VALUES[15],
  gender: DOG_GENDERS_VALUES[1],
  birthdate: new Date("2020-01-01")
} as const satisfies Dog

export const partialDog = {
  id: "efg456",
  name: "Orca",
  photoUrl: null,
  breed: null,
  gender: null,
  birthdate: null,
} as const satisfies Dog

export const createDogFixture = {
  name: "Buddy",
  photoUrl: "https://example.com/dog.jpg",
  breed: null,
  gender: null,
  birthdate: null
} as const satisfies CreateDogInput
