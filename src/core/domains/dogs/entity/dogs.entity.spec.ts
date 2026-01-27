import { describe, expect, test } from "vitest"

import { fullDog, partialDog } from "../fixtures/dogs.entity.fixture"

describe("Dog Entity", () => {
  describe("Dog type structure", () => {
    test("Should allow valid Dog object", () => {
      expect(fullDog).toBeDefined()
      expect(fullDog.id).toBe("abc123")
      expect(fullDog.name).toBe("Cammy")
      expect(fullDog.photoUrl).toBe("https://example.com/dog.jpg")
      expect(fullDog.breed).toBe("Berger Américain Miniature")
      expect(fullDog.gender).toBe("Femelle")
      expect(fullDog.birthdate).toEqual(new Date("2020-01-01"))
    })

    test("Should allow optional fields to be undefined", () => {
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
