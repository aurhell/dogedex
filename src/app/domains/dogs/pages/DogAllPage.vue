<script setup lang="ts">
import { onMounted, ref } from "vue"
import { useDogs } from "../composables/use-dogs"
import { useDogsStore } from "../stores/dogs.store"

const store = useDogsStore()

const { getAll, errorMessage } = useDogs()
const isLoading = ref(false)

onMounted(async () => {
  isLoading.value = true
  await getAll()
  isLoading.value = false
})
</script>

<template>
  <div v-if="isLoading">
    Chargement...
  </div>
  <template v-else>
    <span v-if="store?.dogs?.length === 0">
      Aucune donnée
    </span>
    <span v-else-if="errorMessage">
      {{ errorMessage }}
    </span>
    <ul v-else>
      <li
        v-for="dog in store.dogs"
        :key="dog.id"
      >
        <RouterLink :to="`/dogs/${dog.id}`">
          {{ dog.name }}
        </RouterLink>
      </li>
    </ul>
  </template>
</template>
