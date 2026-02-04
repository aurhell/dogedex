import type { DOG_GENDERS, DOG_BREEDS } from "./dogs.constants"

export type DogGender = (typeof DOG_GENDERS)[keyof typeof DOG_GENDERS]
export type DogBreed = (typeof DOG_BREEDS)[keyof typeof DOG_BREEDS]

/**
 * Dog Entity - Rich Domain Model
 *
 * Contains business logic related to a single dog.
 * Benefits:
 * - Encapsulates dog-specific rules
 * - Prevents invalid states
 * - Makes logic reusable across use cases
 */
export class Dog {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly photoUrl: string | null,
    public readonly breed: DogBreed | null,
    public readonly gender: DogGender | null,
    public readonly birthdate: Date | null
  ) {}

  /**
   * Calculate the dog's age in years
   */
  getAge(): number | null {
    if (!this.birthdate) return null

    const today = new Date()
    const birthDate = new Date(this.birthdate)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }

    return age
  }

  /**
   * Check if the dog is a puppy (less than 1 year old)
   */
  isPuppy(): boolean {
    const age = this.getAge()
    return age !== null && age < 1
  }

  /**
   * Check if the dog is a senior (7+ years old)
   */
  isSenior(): boolean {
    const age = this.getAge()
    return age !== null && age >= 7
  }

  /**
   * Get a display name with breed if available
   */
  getDisplayName(): string {
    return this.breed ? `${this.name} (${this.breed})` : this.name
  }

  /**
   * Check if the dog has complete profile information
   */
  hasCompleteProfile(): boolean {
    return !!(this.photoUrl && this.breed && this.gender && this.birthdate)
  }

  /**
   * Get profile completion percentage
   */
  getProfileCompletion(): number {
    const fields = [this.photoUrl, this.breed, this.gender, this.birthdate]
    const completedFields = fields.filter(field => field !== null).length
    return Math.round((completedFields / fields.length) * 100)
  }

  /**
   * Factory method to create a Dog from plain data
   */
  static fromData(data: {
    id: string
    name: string
    photoUrl: string | null
    breed: DogBreed | null
    gender: DogGender | null
    birthdate: Date | null
  }): Dog {
    return new Dog(
      data.id,
      data.name,
      data.photoUrl,
      data.breed,
      data.gender,
      data.birthdate
    )
  }

  /**
   * Convert to plain object (for serialization)
   */
  toPlainObject(): {
    id: string
    name: string
    photoUrl: string | null
    breed: DogBreed | null
    gender: DogGender | null
    birthdate: Date | null
    } {
    return {
      id: this.id,
      name: this.name,
      photoUrl: this.photoUrl,
      breed: this.breed,
      gender: this.gender,
      birthdate: this.birthdate,
    }
  }
}
