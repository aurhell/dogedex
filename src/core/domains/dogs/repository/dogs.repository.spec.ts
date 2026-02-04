import { describe, expect, test, beforeEach } from "vitest"
import { InMemoryDogRepository } from "./dogs.repository"
import type { CreateDogInput } from "../validation/dogs.schema"
import { createDogFixture } from "../fixtures/dogs.entity.fixture"

describe("InMemoryDogRepository", () => {
  let repository: InMemoryDogRepository

  beforeEach(() => {
    repository = new InMemoryDogRepository()
  })

  describe("Given a new dog to save", () => {
    test("When I save the dog, Then it should be persisted with a generated ID", async () => {
      const input: CreateDogInput = createDogFixture

      const result = await repository.save(input)

      expect(result).toMatchObject({
        name: input.name,
        breed: input.breed,
        gender: input.gender,
        photoUrl: input.photoUrl,
      })
      expect(result.id).toBeDefined()
      expect(typeof result.id).toBe("string")
    })

    test("When I save the dog, Then it should be retrievable from the collection", async () => {
      const input: CreateDogInput = createDogFixture

      await repository.save(input)
      const allDogs = await repository.getAll()

      expect(allDogs).toHaveLength(1)
      expect(allDogs[0].name).toBe(input.name)
    })
  })

  describe("Given a repository state", () => {
    test("When I retrieve all dogs from an empty repository, Then it should return an empty array", async () => {
      const result = await repository.getAll()
      expect(result).toEqual([])
    })

    test("When I retrieve all dogs after saving multiple dogs, Then all dogs should be returned", async () => {
      const input1: CreateDogInput = { ...createDogFixture, name: "Buddy" }
      const input2: CreateDogInput = { ...createDogFixture, name: "Lucy" }

      await repository.save(input1)
      await repository.save(input2)

      const result = await repository.getAll()

      expect(result).toHaveLength(2)
      expect(result.map(d => d.name)).toContain("Buddy")
      expect(result.map(d => d.name)).toContain("Lucy")
    })
  })

  describe("Given an existing dog", () => {
    test("When I search by its ID, Then it should be returned", async () => {
      const input: CreateDogInput = createDogFixture
      const savedDog = await repository.save(input)

      const result = await repository.getById(savedDog.id)

      expect(result).toEqual(savedDog)
    })

    test("When I search by a non-existent ID, Then it should return null", async () => {
      const result = await repository.getById("non-existent-id")
      expect(result).toBeNull()
    })
  })

  describe("Given a dog name to check", () => {
    test("When the name exists in the repository, Then it should return true", async () => {
      const input: CreateDogInput = { ...createDogFixture, name: "Buddy" }
      await repository.save(input)

      const result = await repository.existsByName("Buddy")

      expect(result).toBe(true)
    })

    test("When the name exists with different case, Then it should return true", async () => {
      const input: CreateDogInput = { ...createDogFixture, name: "Buddy" }
      await repository.save(input)

      const result = await repository.existsByName("buddy")

      expect(result).toBe(true)
    })

    test("When the name does not exist, Then it should return false", async () => {
      const result = await repository.existsByName("NonExistent")

      expect(result).toBe(false)
    })
  })

  describe("Given a repository with dogs", () => {
    test("When I clear the repository, Then all dogs should be removed", async () => {
      const input: CreateDogInput = createDogFixture
      await repository.save(input)

      repository.clear()
      const result = await repository.getAll()

      expect(result).toEqual([])
    })
  })
})
