import { describe, expect, test, vi, beforeEach } from "vitest"
import { SupabaseDogRepository } from "./supabase-dog.repository"
import { supabase } from "@/lib/supabase/supabaseClient"
import type { Dog } from "../entity/dogs.entity"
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

  describe("save", () => {
    test("should save a new dog to Supabase", async () => {
      const fakeGeneratedId = "123e4567-e89b-12d3-a456-426614174000"
      const input: CreateDogInput = createDogFixture

      const newDog: Dog = {
        ...input,
        id: fakeGeneratedId,
        breed: input.breed as Dog["breed"],
        gender: input.gender as Dog["gender"],
        birthdate: input.birthdate ? new Date(input.birthdate) : null,
      }

      vi.spyOn(global.crypto, "randomUUID").mockReturnValue(fakeGeneratedId)
      vi.mocked(supabase.from).mockReturnValue({
        insert: vi.fn().mockResolvedValue({ data: newDog }),
      } as any)

      await repository.save(input)

      expect(supabase.from).toHaveBeenCalledWith("Dogs")
      expect(supabase.from("Dogs").insert).toHaveBeenCalledWith(newDog)
    })
  })

  describe("getAll", () => {
    test("should return all dogs from Supabase", async () => {
      const mockDogs: Dog[] = [
        { id: "1", name: "Buddy", photoUrl: null, breed: DOG_BREEDS_VALUES[0], gender: DOG_GENDERS_VALUES[0], birthdate: new Date("2021-01-01") },
        { id: "2", name: "Lucy", photoUrl: null, breed: DOG_BREEDS_VALUES[1], gender: DOG_GENDERS_VALUES[1], birthdate: new Date("2020-05-05") },
      ]

      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockResolvedValue({ data: mockDogs }),
      } as any)

      const result = await repository.getAll()

      expect(result).toEqual(mockDogs)
      expect(supabase.from).toHaveBeenCalledWith("Dogs")
      expect(supabase.from("Dogs").select).toHaveBeenCalledWith("*")
    })
  })

  describe("getById", () => {
    test("should return a dog by ID from Supabase", async () => {
      const mockDog: Dog = { id: "1", name: "Buddy", photoUrl: null, breed: DOG_BREEDS_VALUES[0], gender: DOG_GENDERS_VALUES[1], birthdate: new Date("2021-01-01") }

      vi.mocked(supabase.from).mockReturnValue({
        select: vi.fn().mockReturnValue({
          eq: vi.fn().mockReturnValue({
            single: vi.fn().mockResolvedValue({ data: mockDog }),
          }),
        }),
      } as any)

      const result = await repository.getById("1")

      expect(result).toEqual(mockDog)
      expect(supabase.from).toHaveBeenCalledWith("Dogs")
      expect(supabase.from("Dogs").select).toHaveBeenCalledWith("*")
      expect(supabase.from("Dogs").select("*").eq).toHaveBeenCalledWith("id", "1")
    })

    test("should return null if dog is not found", async () => {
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

  describe("existsByName", () => {
    test("should return true if a dog with the given name exists", async () => {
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

    test("should return false if no dog with the given name exists", async () => {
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
