<script setup lang="ts">
import { DOG_GENDERS, DOG_BREEDS } from "@/core/domains/dogs/entity/dogs.constants"
import type { DogBreed, DogGender } from "@/core/domains/dogs/entity/dogs.entity"
import type { CreateDogInput } from "@/core/domains/dogs/validation/dogs.schema"
import { ref } from "vue"

const name = ref(null)
const breed = ref<DogBreed | null>(null)
const gender = ref<DogGender>("Femelle")
const birthdate = ref(null)

type Emits = {
  (event: "submit", dog: CreateDogInput): void
}

const emit = defineEmits<Emits>()

defineProps<{
  errors: Partial<Record<"name" | "photoUrl" | "gender" | "breed" | "birthdate", string>>
}>()

const submit = () => {
  emit("submit", {
    name: name.value ?? "",
    photoUrl: null,
    breed: breed.value,
    gender: gender.value,
    birthdate: birthdate.value
  })
}
</script>

<template>
  <form
    class="form"
    @submit.prevent="submit"
  >
    <input
      v-model="name"
      placeholder="Nom"
    >
    <span v-if="errors.name">{{ errors.name }}</span>

    <select v-model="gender">
      <option
        v-for="gdr in DOG_GENDERS"
        :key="`gender-${gdr}`"
      >
        {{ gdr }}
      </option>
    </select>
    <span v-if="errors.gender">{{ errors.gender }}</span>

    <select
      v-model="breed"
      placeholder="Race"
    >
      <option
        v-for="brd in DOG_BREEDS"
        :key="`breed-${brd}`"
      >
        {{ brd }}
      </option>
    </select>
    <span v-if="errors.breed">{{ errors.breed }}</span>

    <input
      v-model="birthdate"
      type="text"
    >
    <span v-if="errors.birthdate">{{ errors.birthdate }}</span>

    <button type="submit">
      Créer
    </button>
  </form>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
