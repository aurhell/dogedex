/**
 * Dependency Injection Container
 *
 * This container follows Clean Architecture principles by:
 * - Centralizing dependency creation
 * - Allowing easy swapping of implementations (e.g., for testing)
 * - Inverting dependencies (app depends on core, not the other way around)
 */

type Factory<T> = () => T
type Container = Map<symbol, Factory<any>>

class DIContainer {
  private container: Container = new Map()

  register<T>(token: symbol, factory: Factory<T>): void {
    this.container.set(token, factory)
  }

  resolve<T>(token: symbol): T {
    const factory = this.container.get(token)
    if (!factory) {
      throw new Error(`No factory registered for token: ${token.toString()}`)
    }
    return factory()
  }

  clear(): void {
    this.container.clear()
  }
}

export const container = new DIContainer()

// Export symbols for type-safe dependency injection
export const DI_TOKENS = {
  DOG_REPOSITORY: Symbol('DogRepository'),
  CREATE_DOG_USE_CASE: Symbol('CreateDogUseCase'),
  GET_ALL_DOG_USE_CASE: Symbol('GetAllDogUseCase'),
  GET_DOG_BY_ID_USE_CASE: Symbol('GetDogByIdUseCase'),
} as const
