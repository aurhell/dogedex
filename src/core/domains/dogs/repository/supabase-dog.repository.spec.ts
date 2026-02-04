import { describe, expect, test, vi, beforeEach } from "vitest"
import { SupabaseDogRepository } from "./supabase-dog.repository"
import { supabase } from "@/lib/supabase/supabaseClient"
import { Dog, type DogBreed, type DogGender } from "../entity/dogs.entity"
import type { CreateDogInput } from "../validation/dogs.schema"
import { createDogFixture } from "../fixtures/dogs.entity.fixture"
import { DOG_BREEDS_VALUES, DOG_GENDERS_VALUES } from "../entity/dogs.constants"

vi.mock("@/lib/supabase/supabaseClient", () => ({
  supabase: {
    from: vi.fn(() => ({
      insert: vi.fn(),
      select: vi.fn(),
      eq: vi.fn(),
      ilike: vi.fn(),
    })),
  },
}))

describe("SupabaseDogRepository", () => {
  let repository: SupabaseDogRepository

  beforeEach(() => {
    repository = new SupabaseDogRepository()
    vi.clearAllMocks()
  })

  describe("Given a new dog to save", () => {
    test("When I save the dog, Then it should be persisted in Supabase", async () => {
      const fakeGeneratedId = "123e4567-e89b-12d3-a456-426614174000"
      const input: CreateDogInput = createDogFixture

      const dogData = {
        id: fakeGeneratedId,
        breed: input.breed as DogBreed,
        gender: input.gender as DogGender,
        birthdate: input.birthdate ? new Date(input.birthdate) : null,
        name: input.name,
        photoUrl: input.photoUrl,
      }

      vi.spyOn(global.crypto, "randomUUID").mockReturnValue(fakeGeneratedId)
      vi.mocked(supabase.from).mockReturnValue({
        insert: vi.fn().mockResolvedValue({ data: dogData }),
      } as any)

      await repository.save(input)

      expect(supabase.from).toHaveBeenCalledWith("Dogs")
      expect(supabase.from("Dogs").insert).toHaveBeenCalledWith(dogData)
    })
  })

  describe("Given dogs stored in Supabase", () => {
    test("When I retrieve all dogs, Then all dogs should be returned as Dog instances", async () => {
      const mockDogsData = [
        { id: "1", name: "Buddy", photoUrl: null, breed: DOG_BREEDS_VALUES[0], gender: DOG_GENDERS_VALUES[0], birthdate: new Date("2021-01-01") },
        { id: "2", name: "Lucy", photoUrl: null, breed: DOG_BREEDS_VALUES[1], gender: DOG_GENDERS_VALUES[1], birthdate: new Date("2020-05-05") },
      ]

      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockResolvedValue({ data: mockDogsData }),
      } as any)

      const result = await repository.getAll()

      expect(result).toHaveLength(2)
      expect(result[0]).toBeInstanceOf(Dog)
      expect(result[0].name).toBe("Buddy")
      expect(supabase.from).toHaveBeenCalledWith("Dogs")
      expect(supabase.from("Dogs").select).toHaveBeenCalledWith("*")
    })
  })

  describe("Given an existing dog ID", () => {
    test("When I search by the ID, Then the dog should be returned as a Dog instance", async () => {
      const mockDogData = { id: "1", name: "Buddy", photoUrl: null, breed: DOG_BREEDS_VALUES[0], gender: DOG_GENDERS_VALUES[1], birthdate: new Date("2021-01-01") }

      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({ data: mockDogData }),
          }),
        }),
      } as any)

      const result = await repository.getById("1")

      expect(result).toBeInstanceOf(Dog)
      expect(result?.name).toBe("Buddy")
      expect(supabase.from).toHaveBeenCalledWith("Dogs")
      expect(supabase.from("Dogs").select).toHaveBeenCalledWith("*")
      expect(supabase.from("Dogs").select("*").eq).toHaveBeenCalledWith("id", "1")
    })

    test("When I search by a non-existent ID, Then it should return null", async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({ data: null, error: "Not found" }),
          }),
        }),
      } as any)

      const result = await repository.getById("non-existent-id")

      expect(result).toBeNull()
    })
  })

  describe("Given a dog name to check", () => {
    test("When the name exists in Supabase, Then it should return true", async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          ilike: vi.fn().mockResolvedValue({ data: [{ id: "1", name: "Buddy" }] }),
        }),
      } as any)

      const result = await repository.existsByName("Buddy")

      expect(result).toBe(true)
      expect(supabase.from).toHaveBeenCalledWith("Dogs")
      expect(supabase.from("Dogs").select).toHaveBeenCalledWith("*")
      expect(supabase.from("Dogs").select("*").ilike).toHaveBeenCalledWith("name", "Buddy")
    })

    test("When the name does not exist, Then it should return false", async () => {
      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          ilike: vi.fn().mockResolvedValue({ data: [] }),
        }),
      } as any)

      const result = await repository.existsByName("NonExistentName")

      expect(result).toBe(false)
    })
  })
})
