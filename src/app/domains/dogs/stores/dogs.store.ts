import { ref, type Ref } from "vue"
import { defineStore } from "pinia"
import type { Dog } from "@/core/domains/dogs/entity/dogs.entity"

export const useDogsStore = defineStore("dogs", () => {
  const dogs: Ref<Dog[]> = ref([])
  const dog: Ref<Dog | null> = ref(null)

  return { dogs, dog }
})
