<script setup lang="ts">
import DogCreateForm from "../components/DogCreateForm.vue"
import { useRouter } from "vue-router"
import type { CreateDogInput } from "@/core/domains/dogs/validation/dogs.schema"
import { useDogForm } from "../composables/use-dog-form"

const router = useRouter()

const { create, errors } = useDogForm()

const handleSubmit = async (data: CreateDogInput) => {
  await create(data)

  if (Object.keys(errors).length === 0) {
    router.push("/dogs")
  }
}
</script>

<template>
  <div>
    <h1>Créer un nouveau chien</h1>
    <DogCreateForm
      :errors="errors"
      @submit="handleSubmit"
    />
  </div>
</template>
