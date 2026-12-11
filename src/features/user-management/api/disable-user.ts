import { api } from "@/lib/api-client"
import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsersQueryOptions } from "./get-users"

export type DisableUserDTO = {
  userId: string
}

export const disableUser = ({ userId }: DisableUserDTO) => {
  return api.post(`/api/users/${userId}/disable/`)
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
