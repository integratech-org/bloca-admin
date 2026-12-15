import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsersQueryOptions } from "./get-users"
import { usersDisableUser } from "@/client"

export type DisableUserDTO = {
  userId: string
}

export const disableUser = async ({ userId }: DisableUserDTO) => {
  const res = await usersDisableUser({
    path: { user_id: Number(userId) },
    throwOnError: true,
  })
  return res.data
}

type UseDisableUserOptions = {
  mutationConfig?: MutationConfig<typeof disableUser>
}

export const useDisableUser = ({
  mutationConfig,
}: UseDisableUserOptions = {}) => {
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
    mutationFn: disableUser,
  })
}
