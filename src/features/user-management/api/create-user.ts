import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import z from "zod"
import { getUsersQueryOptions } from "./get-users"
import {
  usersCreateUser,
  type UserCreateIn,
  type UserCreateOut,
} from "@/client"

export const createUserInputSchema = z.object({
  email: z.string().email("Invalid email address"),
  first_name: z.string().min(1, "First name is required"),
  last_name: z.string().min(1, "Last name is required"),
  role: z.enum(["system_admin", "admin", "operator"]),
}) satisfies z.ZodType<UserCreateIn>

export const createUser = async ({
  data,
}: {
  data: UserCreateIn
}): Promise<UserCreateOut> => {
  const res = await usersCreateUser({ body: data, throwOnError: true })
  return res.data
}

type UseCreateUserOptions = {
  mutationConfig?: MutationConfig<typeof createUser>
}

export const useCreateUser = ({
  mutationConfig,
}: UseCreateUserOptions = {}) => {
  const queryClient = useQueryClient()

  const { onSuccess, ...restConfig } = mutationConfig || {}

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: getUsersQueryOptions().queryKey,
      })
      onSuccess?.(...args)
    },
    ...restConfig,
    mutationFn: createUser,
  })
}
