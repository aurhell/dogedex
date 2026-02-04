# Guide de Migration - Clean Architecture

## 🎯 Changements apportés

### 1. Nouveau système de Dependency Injection

#### Configuration au démarrage de l'application

Dans [main.ts](src/main.ts), ajoutez :

```typescript
import { configureDependencies } from "@/core/di/container.config";

// Configure dependencies for production
configureDependencies();
```

### 2. Utilisation dans les composables

#### ❌ Avant

```typescript
// use-dog-form.ts
const createDogUseCase = new CreateDogUseCase(new InMemoryDogRepository());

const create = async (dog: any) => {
  await createDogUseCase.execute(dog);
  store.dogs.push(dog); // Mutation directe du store
};
```

#### ✅ Après

```typescript
// use-dog-form.ts
import { getDogService } from "../services/dog.service";

const dogService = getDogService();

const create = async (dog: CreateDogInput): Promise<Dog | null> => {
  const createdDog = await dogService.createDog(dog);
  return createdDog; // Retourne le chien créé
};
```

**Important** : Le composable ne gère plus le store directement. Le composant appelant doit mettre à jour le store si nécessaire.

### 3. Mise à jour du composant

Si vous utilisez `useDogForm` dans un composant :

```typescript
// DogCreateForm.vue
import { useDogForm } from "@/app/domains/dogs/composables/use-dog-form";
import { useDogsStore } from "@/app/domains/dogs/stores/dogs.store";

const { create, errors } = useDogForm();
const store = useDogsStore();

const handleSubmit = async (formData: CreateDogInput) => {
  const createdDog = await create(formData);

  if (createdDog) {
    // Mise à jour du store uniquement en cas de succès
    store.dogs.push(createdDog);
    // Optionnel : redirection ou notification
  }
  // Les erreurs sont déjà dans `errors`
};
```

### 4. Tests

#### Tests unitaires (Use Cases)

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

#### Tests de composables (si nécessaire)

```typescript
import {
  configureTestDependencies,
  getTestRepository,
} from "@/core/di/test.config";

describe("useDogForm", () => {
  beforeEach(() => {
    configureTestDependencies();
    const repo = getTestRepository();
    repo.clear();
  });

  // Vos tests...
});
```

## 📦 Nouveaux fichiers créés

### Infrastructure DI

- `src/core/di/container.ts` - Container DI
- `src/core/di/container.config.ts` - Config production (Supabase)
- `src/core/di/test.config.ts` - Config tests (InMemory)

### Repositories

- `src/core/domains/dogs/repository/supabase-dog.repository.ts` - Implémentation Supabase
- `src/core/domains/dogs/repository/dogs.repository.ts` - Interface + InMemory (mis à jour)

### Services (Adapters)

- `src/app/domains/dogs/services/dog.service.ts` - Service layer

### Documentation

- `ARCHITECTURE.md` - Documentation complète de l'architecture
- `MIGRATION.md` - Ce guide

## ✅ Checklist de migration

- [x] Créer le système DI
- [x] Créer les repositories (Supabase + InMemory)
- [x] Créer le service layer
- [x] Mettre à jour les composables
- [x] Configurer le DI dans main.ts
- [x] Mettre à jour les tests
- [ ] Mettre à jour les composants Vue qui utilisent `useDogForm`
- [ ] Vérifier que l'application fonctionne en production

## 🔍 Points d'attention

1. **Store updates** : Les composables ne mettent plus à jour le store automatiquement. C'est la responsabilité du composant.

2. **Type safety** : Les composables retournent maintenant `Dog | null` au lieu de `void`. Gérez les deux cas.

3. **Error handling** : Les erreurs de validation sont toujours dans `errors`, mais les autres erreurs doivent être gérées par le composant.

## 📚 Pour aller plus loin

Consultez [ARCHITECTURE.md](ARCHITECTURE.md) pour une compréhension complète de l'architecture mise en place.
