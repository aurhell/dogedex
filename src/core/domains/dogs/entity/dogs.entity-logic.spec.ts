import { describe, expect, test } from "vitest"
import { Dog } from "./dogs.entity"
import { DOG_BREEDS_VALUES, DOG_GENDERS_VALUES } from "./dogs.constants"

describe("Dog Entity - Business Logic", () => {
  describe("Given plain dog data", () => {
    test("When I create a Dog from complete data, Then it should be a Dog instance with all properties", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: "https://example.com/rex.jpg",
        breed: DOG_BREEDS_VALUES[0],
        gender: DOG_GENDERS_VALUES[0],
        birthdate: new Date("2020-01-01")
      })

      expect(dog).toBeInstanceOf(Dog)
      expect(dog.name).toBe("Rex")
      expect(dog.birthdate).toEqual(new Date("2020-01-01"))
    })

    test("When I create a Dog with null optional values, Then it should handle null values correctly", () => {
      const dog = Dog.fromData({
        id: "2",
        name: "Buddy",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: null
      })

      expect(dog.photoUrl).toBeNull()
      expect(dog.breed).toBeNull()
      expect(dog.birthdate).toBeNull()
    })
  })

  describe("Given a dog with a birthdate", () => {
    test("When I calculate the age of a 3-year-old dog, Then it should return 3", () => {
      const threeYearsAgo = new Date()
      threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3)

      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: threeYearsAgo
      })

      expect(dog.getAge()).toBe(3)
    })

    test("When the birthdate is null, Then it should return null", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: null
      })

      expect(dog.getAge()).toBeNull()
    })

    test("When the birthday hasn't occurred yet this year, Then it should not count the current year", () => {
      const birthdate = new Date()
      birthdate.setFullYear(birthdate.getFullYear() - 1)
      birthdate.setMonth(birthdate.getMonth() + 1) // Birthday is next month

      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate
      })

      expect(dog.getAge()).toBe(0)
    })
  })

  describe("Given a dog age", () => {
    test("When the dog is less than 1 year old, Then isPuppy should return true", () => {
      const sixMonthsAgo = new Date()
      sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

      const dog = Dog.fromData({
        id: "1",
        name: "Puppy",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: sixMonthsAgo
      })

      expect(dog.isPuppy()).toBe(true)
    })

    test("When the dog is 1 year or older, Then isPuppy should return false", () => {
      const twoYearsAgo = new Date()
      twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2)

      const dog = Dog.fromData({
        id: "1",
        name: "Adult",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: twoYearsAgo
      })

      expect(dog.isPuppy()).toBe(false)
    })

    test("When the birthdate is null, Then isPuppy should return false", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Unknown",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: null
      })

      expect(dog.isPuppy()).toBe(false)
    })
  })

  describe("Given a senior dog threshold", () => {
    test("When the dog is 7 years or older, Then isSenior should return true", () => {
      const eightYearsAgo = new Date()
      eightYearsAgo.setFullYear(eightYearsAgo.getFullYear() - 8)

      const dog = Dog.fromData({
        id: "1",
        name: "Senior",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: eightYearsAgo
      })

      expect(dog.isSenior()).toBe(true)
    })

    test("When the dog is less than 7 years old, Then isSenior should return false", () => {
      const fiveYearsAgo = new Date()
      fiveYearsAgo.setFullYear(fiveYearsAgo.getFullYear() - 5)

      const dog = Dog.fromData({
        id: "1",
        name: "Adult",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: fiveYearsAgo
      })

      expect(dog.isSenior()).toBe(false)
    })
  })

  describe("Given a dog's name and breed", () => {
    test("When the breed is available, Then getDisplayName should include the breed", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: null,
        breed: "Labrador Retriever",
        gender: null,
        birthdate: null
      })

      expect(dog.getDisplayName()).toBe("Rex (Labrador Retriever)")
    })

    test("When the breed is null, Then getDisplayName should return only the name", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: null
      })

      expect(dog.getDisplayName()).toBe("Rex")
    })
  })

  describe("Given a dog profile completeness", () => {
    test("When all optional fields are filled, Then hasCompleteProfile should return true", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: "https://example.com/rex.jpg",
        breed: DOG_BREEDS_VALUES[0],
        gender: DOG_GENDERS_VALUES[0],
        birthdate: new Date("2020-01-01")
      })

      expect(dog.hasCompleteProfile()).toBe(true)
    })

    test("When any optional field is missing, Then hasCompleteProfile should return false", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: null,
        breed: DOG_BREEDS_VALUES[0],
        gender: DOG_GENDERS_VALUES[0],
        birthdate: new Date("2020-01-01")
      })

      expect(dog.hasCompleteProfile()).toBe(false)
    })
  })

  describe("Given different profile completion states", () => {
    test("When all optional fields are filled, Then getProfileCompletion should return 100%", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: "https://example.com/rex.jpg",
        breed: DOG_BREEDS_VALUES[0],
        gender: DOG_GENDERS_VALUES[0],
        birthdate: new Date("2020-01-01")
      })

      expect(dog.getProfileCompletion()).toBe(100)
    })

    test("When all optional fields are null, Then getProfileCompletion should return 0%", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: null,
        breed: null,
        gender: null,
        birthdate: null
      })

      expect(dog.getProfileCompletion()).toBe(0)
    })

    test("When half of the fields are filled, Then getProfileCompletion should return 50%", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: "https://example.com/rex.jpg",
        breed: DOG_BREEDS_VALUES[0],
        gender: null,
        birthdate: null
      })

      expect(dog.getProfileCompletion()).toBe(50)
    })
  })

  describe("Given a Dog instance", () => {
    test("When I convert it to a plain object, Then it should return a plain object with all properties", () => {
      const dog = Dog.fromData({
        id: "1",
        name: "Rex",
        photoUrl: "https://example.com/rex.jpg",
        breed: DOG_BREEDS_VALUES[0],
        gender: DOG_GENDERS_VALUES[0],
        birthdate: new Date("2020-01-01")
      })

      const plain = dog.toPlainObject()

      expect(plain).toEqual({
        id: "1",
        name: "Rex",
        photoUrl: "https://example.com/rex.jpg",
        breed: DOG_BREEDS_VALUES[0],
        gender: DOG_GENDERS_VALUES[0],
        birthdate: new Date("2020-01-01")
      })
      expect(plain).not.toBeInstanceOf(Dog)
    })
  })
})
