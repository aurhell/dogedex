import { describe, expect, test } from "vitest"

import { fullDog, partialDog } from "../fixtures/dogs.entity.fixture"

describe("Dog Entity", () => {
  describe("Given a Dog with all fields filled", () => {
    test("When I access its properties, Then all values should be correctly set", () => {
      expect(fullDog).toBeDefined()
      expect(fullDog.id).toBe("abc123")
      expect(fullDog.name).toBe("Cammy")
      expect(fullDog.photoUrl).toBe("https://example.com/dog.jpg")
      expect(fullDog.breed).toBe("Berger Américain Miniature")
      expect(fullDog.gender).toBe("Femelle")
      expect(fullDog.birthdate).toEqual(new Date("2020-01-01"))
    })
  })

  describe("Given a Dog with minimal required fields", () => {
    test("When I access its properties, Then optional fields should be null", () => {
      expect(partialDog).toBeDefined()
      expect(partialDog.id).toBe("efg456")
      expect(partialDog.name).toBe("Orca")
      expect(partialDog.photoUrl).toBeNull()
      expect(partialDog.gender).toBeNull()
      expect(partialDog.breed).toBeNull()
      expect(partialDog.birthdate).toBeNull()
    })
  })
})
