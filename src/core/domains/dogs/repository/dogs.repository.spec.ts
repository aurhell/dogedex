import { describe, expect, test, beforeEach } from "vitest"
import { InMemoryDogRepository } from "./dogs.repository"
import type { CreateDogInput } from "../validation/dogs.schema"
import { createDogFixture } from "../fixtures/dogs.entity.fixture"

describe("InMemoryDogRepository", () => {
  let repository: InMemoryDogRepository

  beforeEach(() => {
    repository = new InMemoryDogRepository()
  })

  describe("save", () => {
    test("should save a new dog and return it with generated ID", async () => {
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

    test("should store the dog in memory", async () => {
      const input: CreateDogInput = createDogFixture

      await repository.save(input)
      const allDogs = await repository.getAll()

      expect(allDogs).toHaveLength(1)
      expect(allDogs[0].name).toBe(input.name)
    })
  })

  describe("getAll", () => {
    test("should return empty array when no dogs", async () => {
      const result = await repository.getAll()
      expect(result).toEqual([])
    })

    test("should return all saved dogs", async () => {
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

  describe("getById", () => {
    test("should return a dog by ID", async () => {
      const input: CreateDogInput = createDogFixture
      const savedDog = await repository.save(input)

      const result = await repository.getById(savedDog.id)

      expect(result).toEqual(savedDog)
    })

    test("should return null if dog is not found", async () => {
      const result = await repository.getById("non-existent-id")
      expect(result).toBeNull()
    })
  })

  describe("existsByName", () => {
    test("should return true if a dog with the name exists", async () => {
      const input: CreateDogInput = { ...createDogFixture, name: "Buddy" }
      await repository.save(input)

      const result = await repository.existsByName("Buddy")

      expect(result).toBe(true)
    })

    test("should return true for case-insensitive match", async () => {
      const input: CreateDogInput = { ...createDogFixture, name: "Buddy" }
      await repository.save(input)

      const result = await repository.existsByName("buddy")

      expect(result).toBe(true)
    })

    test("should return false if no dog with the name exists", async () => {
      const result = await repository.existsByName("NonExistent")

      expect(result).toBe(false)
    })
  })

  describe("clear", () => {
    test("should remove all dogs", async () => {
      const input: CreateDogInput = createDogFixture
      await repository.save(input)

      repository.clear()
      const result = await repository.getAll()

      expect(result).toEqual([])
    })
  })
})
