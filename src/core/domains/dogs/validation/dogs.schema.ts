import { z } from "zod"

import { DOG_BREEDS_VALUES, DOG_GENDERS_VALUES } from "../entity/dogs.constants"
import { createEnum } from "@/lib/zod/createEnum"

export const CreateDogSchema = z.object({
  name: z.string().min(1, { message: "Le nom est requis" }),
  photoUrl: z.string().url().nullable(),
  breed: createEnum(DOG_BREEDS_VALUES).nullable(),
  gender: createEnum(DOG_GENDERS_VALUES).nullable(),
  birthdate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
})

export type CreateDogInput = z.infer<typeof CreateDogSchema>
