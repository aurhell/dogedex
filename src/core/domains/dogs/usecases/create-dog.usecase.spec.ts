import { describe, expect, test, beforeEach } from "vitest"
import { CreateDogUseCase } from "@/core/domains/dogs/usecases/create-dog.usecase"
import { InMemoryDogRepository } from "@/core/domains/dogs/repository/dogs.repository"
import type { CreateDogInput } from "../validation/dogs.schema"
import { DogValidationError, DogAlreadyExistsError } from "../validation/dogs.errors"

describe("CreateDogUseCase", () => {
  let repository: InMemoryDogRepository
  let useCase: CreateDogUseCase

  beforeEach(() => {
    repository = new InMemoryDogRepository()
    useCase = new CreateDogUseCase(repository)
  })

  describe("Given a dog with valid data", () => {
    test("When I create a dog, Then it should be created successfully", async () => {
      const dogData: CreateDogInput = {
        name: "NewDog",
        breed: null,
        photoUrl: null,
        gender: null,
        birthdate: null
      }

      const result = await useCase.execute(dogData)

      expect(result).toMatchObject({
        name: "NewDog",
        breed: null,
        photoUrl: null,
        gender: null,
        birthdate: null,
      })
      expect(result.id).toBeDefined()
    })

    test("When I create a dog with an existing name, Then it should throw DogAlreadyExistsError", async () => {
      const dogData: CreateDogInput = {
        name: "ExistingDog",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: null
      }

      // First create a dog
      await useCase.execute(dogData)

      // Try to create another dog with the same name
      await expect(useCase.execute(dogData)).rejects.toThrow(DogAlreadyExistsError)
    })
  })

  describe("Given a dog with invalid data", () => {
    test("When I create a dog with an empty name, Then it should throw DogValidationError", async () => {
      const dogData = {
        name: "",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: null
      } as CreateDogInput

      await expect(useCase.execute(dogData)).rejects.toThrow(DogValidationError)
    })
  })
})

