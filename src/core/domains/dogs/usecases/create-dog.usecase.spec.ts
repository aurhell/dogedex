import { describe, expect, test } from "vitest"

import { CreateDogUseCase } from "@/core/domains/dogs/usecases/create-dog.usecase"
import type { DogRepository } from "@/core/domains/dogs/repository/dogs.repository"
import type { CreateDogInput } from "../validation/dogs.schema"
import type { Dog, DogBreed, DogGender } from "../entity/dogs.entity"
import { DogValidationError } from "../validation/dogs.errors"

const mockDogRepository: DogRepository = {
  existsByName: async (name: string) => Promise.resolve(name === "TakenDog"),
  save: async (dog: CreateDogInput): Promise<Dog> => {
    return {
      id: "1",
      name: dog.name,
      photoUrl: null,
      breed: dog.breed as DogBreed,
      gender: dog.gender as DogGender,
      birthdate: dog.birthdate ? new Date(dog.birthdate) : null,
    }
  },
  getAll: async (): Promise<Dog[]> => {
    return [
      {
        id: "1",
        name: "Rex",
        photoUrl: null,
        breed: "Labrador Retriever" as DogBreed,
        gender: null,
        birthdate: null,
      }
    ]
  },
  getById: async (_id: string): Promise<Dog | null> => {
    return {
      id: "1",
      name: "Medor",
      photoUrl: null,
      breed: "Labrador Retriever" as DogBreed,
      gender: null,
      birthdate: null,
    }
  },
}

describe("As a user, I want to create a dog", () => {

  describe("Given a dog with valid data", () => {

    test("When I create a dog, Then it should be created successfully", async () => {
      const createDogUseCase = new CreateDogUseCase(mockDogRepository)
      const dogData: CreateDogInput = {
        name: "NewDog",
        breed: null,
        photoUrl: null,
        gender: null,
        birthdate: null
      }
      const result = await createDogUseCase.execute(dogData)
      expect(result).toEqual({
        id: "1",
        name: "NewDog",
        breed: null,
        photoUrl: null,
        gender: null,
        birthdate: null,
      })
    })

    test("When I create a dog with an existing name, Then it should throw an error", async () => {
      const createDogUseCase = new CreateDogUseCase(mockDogRepository)
      const dogData: CreateDogInput = {
        name: "TakenDog",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: null
      }
      try {
        await createDogUseCase.execute(dogData)
      } catch ({ message, name }: any) {
        expect(message).toEqual("This name already exists")
        expect(name).toEqual("DOG_ALREADY_EXISTS")
      }
    })

    // test("When I create a dog with an empty name, Then it should throw an error", async () => {
    //   const createDogUseCase = new CreateDogUseCase(mockDogRepository)
    //   const dogData: CreateDogInput = {
    //     name: "",
    //     officialName: "NewDogOfficial",
    //     breed: "Labrador",
    //   }
    //   try {
    //     await createDogUseCase.execute(dogData)
    //   } catch ({ message }: any) {
    //     expect(message).toEqual("Dog with name \"TakenDog\" already exists")
    //   }
    // })
  })

  describe("Given a dog with invalid data", () => {

    test("When I create a dog with an invalid name, Then it should throw an error", async () => {
      const createDogUseCase = new CreateDogUseCase(mockDogRepository)
      const dogData: CreateDogInput = {
        name: "a",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: null
      }
      try {
        await createDogUseCase.execute(dogData)
      } catch (err: any) {
        expect(err).toBeInstanceOf(DogValidationError)
        expect(err.issues[0]).toEqual(
          {
            path: "name",
            message: "Le nom est requis",
          }
        )
      }
    })

    test("When I create a dog with an invalid breed, Then it should throw an error", async () => {})

    test("When I create a dog with an invalid gender, Then it should throw an error", async () => {})

    test("When I create a dog with an invalid birthdate, Then it should throw an error", async () => {})

  })

})
