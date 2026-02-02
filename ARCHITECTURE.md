# Architecture du projet Dogedex

## 📐 Clean Architecture

Ce projet suit les principes de la **Clean Architecture** (Robert C. Martin) avec une séparation claire entre :

### Structure des couches

```
src/
├── core/                    # 🔵 Couche Domain (Business Logic)
│   ├── di/                  # Dependency Injection Container
│   │   ├── container.ts            # DI Container principal
│   │   ├── container.config.ts     # Configuration production
│   │   └── test.config.ts          # Configuration tests
│   └── domains/
│       └── dogs/
│           ├── entity/             # Entités métier
│           ├── repository/         # Interfaces & implémentations
│           ├── usecases/           # Cas d'usage (business logic)
│           └── validation/         # Schémas & erreurs métier
│
├── app/                     # 🟢 Couche Application (Presentation)
│   └── domains/
│       └── dogs/
│           ├── components/         # Composants Vue
│           ├── composables/        # Composables Vue
│           ├── pages/              # Pages
│           ├── router/             # Routes
│           ├── services/           # Services (adapters)
│           └── stores/             # State management (Pinia)
│
└── lib/                     # 🟡 Couche Infrastructure
    └── supabase/                   # Client Supabase
```

## 🎯 Principes appliqués

### 1. Dependency Inversion (SOLID)

Les couches hautes ne dépendent **jamais** des couches basses. Les abstractions (interfaces) sont définies dans `core/`.

**❌ Avant (violation):**

```typescript
// Composable dépend directement de l'implémentation
const createDogUseCase = new CreateDogUseCase(new InMemoryDogRepository());
```

**✅ Après (correct):**

```typescript
// Composable utilise le service qui lui-même utilise le DI Container
const dogService = getDogService();
await dogService.createDog(dog);
```

### 2. Séparation des responsabilités

#### **Core (Domain Layer)**

- ✅ Logique métier pure
- ✅ Entités et types
- ✅ Use cases
- ✅ Interfaces de repository
- ❌ **Aucune** dépendance à Vue, Pinia, ou frameworks externes

#### **App (Presentation Layer)**

- ✅ Composants Vue
- ✅ Gestion d'état (Pinia stores)
- ✅ Orchestration via services
- ✅ Gestion des erreurs UI
- ❌ **Aucune** logique métier

#### **Lib (Infrastructure Layer)**

- ✅ Clients externes (Supabase, API)
- ✅ Utilitaires techniques

### 3. Repositories : 2 implémentations

#### `InMemoryDogRepository` (tests)

Repository en mémoire pour les tests unitaires. Pas de dépendance à Supabase.

```typescript
import { InMemoryDogRepository } from "@/core/domains/dogs/repository/dogs.repository";

// Tests
const repo = new InMemoryDogRepository();
await repo.save(dog);
repo.clear(); // Nettoyer entre les tests
```

#### `SupabaseDogRepository` (production)

Repository utilisant Supabase pour la persistance.

```typescript
import { SupabaseDogRepository } from "@/core/domains/dogs/repository/supabase-dog.repository";

// Configuré automatiquement via le DI Container
```

### 4. Dependency Injection Container

Le container centralise la création des dépendances.

#### Configuration Production ([container.config.ts](src/core/di/container.config.ts))

```typescript
import { configureDependencies } from "@/core/di/container.config";

// Dans main.ts
configureDependencies(); // Configure Supabase repository
```

#### Configuration Tests ([test.config.ts](src/core/di/test.config.ts))

```typescript
import {
  configureTestDependencies,
  getTestRepository,
} from "@/core/di/test.config";

beforeEach(() => {
  configureTestDependencies(); // Configure InMemory repository
  const repo = getTestRepository();
  repo.clear();
});
```

### 5. Service Layer (Adapters)

Les services agissent comme **adaptateurs** entre la présentation (Vue) et le domain (use cases).

**Avantages:**

- Cache les détails du DI Container
- Fournit une API simple pour les composables
- Facilite le mock dans les tests

```typescript
// app/domains/dogs/services/dog.service.ts
export class DogService {
  async createDog(input: CreateDogInput): Promise<Dog> {
    return await this.createDogUseCase.execute(input);
  }
}
```

## 🔄 Flux de données

```
┌─────────────────────────────────────────────────────────────┐
│                      VUE COMPONENT                          │
│  (DogCreateForm.vue)                                        │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                     COMPOSABLE                              │
│  (useDogForm)                                               │
│  - Gère l'état du formulaire (erreurs)                     │
│  - Appelle le service                                       │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                      SERVICE                                │
│  (DogService)                                               │
│  - Adapteur entre présentation et domain                   │
│  - Récupère les use cases via DI                           │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                     USE CASE                                │
│  (CreateDogUseCase)                                         │
│  - Logique métier pure                                      │
│  - Validation                                               │
│  - Règles business                                          │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    REPOSITORY                               │
│  (SupabaseDogRepository | InMemoryDogRepository)            │
│  - Persistance des données                                  │
└─────────────────────────────────────────────────────────────┘
```

## 🧪 Tests

### Tests Unitaires (Use Cases)

Les use cases sont testés avec `InMemoryDogRepository` :

```typescript
import { InMemoryDogRepository } from '@/core/domains/dogs/repository/dogs.repository'

describe('CreateDogUseCase', () => {
  let repository: InMemoryDogRepository
  let useCase: CreateDogUseCase

  beforeEach(() => {
    repository = new InMemoryDogRepository()
    useCase = new CreateDogUseCase(repository)
  })

  test('should create a dog', async () => {
    const result = await useCase.execute({ name: 'Rex', ... })
    expect(result.id).toBeDefined()
  })
})
```

### Tests de Repository

Chaque repository a ses propres tests :

- `InMemoryDogRepository` : Tests de logique en mémoire
- `SupabaseDogRepository` : Tests mockés de Supabase

## 🎓 Bonnes pratiques

### ✅ DO

- Placer la logique métier dans les **use cases**
- Utiliser des **interfaces** pour les repositories
- Injecter les dépendances via le **DI Container**
- Tester avec `InMemoryDogRepository`
- Garder les composables **légers** (orchestration uniquement)

### ❌ DON'T

- Ne pas mettre de logique métier dans les composables
- Ne pas instancier directement les repositories
- Ne pas appeler Supabase depuis les composables
- Ne pas coupler les use cases à Vue/Pinia
- Ne pas mélanger présentation et business logic

## 📚 Ressources

- [Clean Architecture - Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Dependency Inversion Principle](https://en.wikipedia.org/wiki/Dependency_inversion_principle)
- [Repository Pattern](https://martinfowler.com/eaaCatalog/repository.html)
