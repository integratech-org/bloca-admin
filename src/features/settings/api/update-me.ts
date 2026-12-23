import { usersUpdateMe, type MeOut, type MeUpdateIn } from "@/client"
import { userKey } from "@/lib/auth"
import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import z from "zod"

export const updateMeInputSchema = z.object({
  address_line: z
    .string()
    .max(255, "Address line must be less than 255 characters")
    .optional(),
  barangay: z
    .string()
    .max(100, "Barangay must be less than 100 characters")
    .optional(),
  city_municipality: z
    .string()
    .max(100, "City/Municipality must be less than 100 characters")
    .optional(),
  province: z
    .string()
    .max(100, "Province must be less than 100 characters")
    .optional(),
}) satisfies z.ZodType<MeUpdateIn>

export type UpdateMeDTO = {
  data: MeUpdateIn
}

export const updateMe = async ({ data }: UpdateMeDTO): Promise<MeOut> => {
  const res = await usersUpdateMe({
    body: data,
    throwOnError: true,
  })
  return res.data
}

type UseUpdateMeOptions = {
  mutationConfig?: MutationConfig<typeof updateMe>
}

export const useUpdateMe = ({ mutationConfig }: UseUpdateMeOptions = {}) => {
  const queryClient = useQueryClient()

  const { onSuccess, ...restConfig } = mutationConfig || {}

  return useMutation({
    onSuccess: (...args) => {
      queryClient.setQueryData(userKey, args[0])
      onSuccess?.(...args)
    },
    ...restConfig,
    mutationFn: updateMe,
  })
}
