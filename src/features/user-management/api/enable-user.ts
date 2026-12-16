import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsersQueryOptions } from "./get-users"
import { usersEnableUser } from "@/client"

export type EnableUserDTO = {
  userId: string
}

export const enableUser = async ({ userId }: EnableUserDTO) => {
  const res = await usersEnableUser({
    path: { user_id: Number(userId) },
    throwOnError: true,
  })
  return res.data
}

type UseEnableUserOptions = {
  mutationConfig?: MutationConfig<typeof enableUser>
}

export const useEnableUser = ({
  mutationConfig,
}: UseEnableUserOptions = {}) => {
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
    mutationFn: enableUser,
  })
}
