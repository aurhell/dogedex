<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue"
import { useDogs } from "../composables/use-dogs"
import { useDogsStore } from "../stores/dogs.store"
import { useRoute } from "vue-router"

const store = useDogsStore()

const { getOne, errorMessage } = useDogs()

const dogId = useRoute().params.id as string
const isLoading = ref(false)

onMounted(async () => {
  isLoading.value = true
  await getOne(dogId)
  isLoading.value = false
})

onUnmounted(() => {
  store.dog = null
})
</script>

<template>
  <div v-if="isLoading">
    Chargement...
  </div>
  <template v-else>
    <div v-if="errorMessage">
      {{ errorMessage }}
    </div>
    <div v-if="store.dog">
      <h1>Chien</h1>
      <p>Page d’information sur le chien</p>
      <h2>Informations</h2>
      <p>Nom: {{ store.dog.name }}</p>
    </div>
    <div v-else>
      Aucune donnée
    </div>
  </template>
</template>
