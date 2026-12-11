import { api } from "@/lib/api-client"
import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getUsersQueryOptions } from "./get-users"

export type EnableUserDTO = {
  userId: string
}

export const enableUser = ({ userId }: EnableUserDTO) => {
  return api.post(`/api/users/${userId}/enable/`)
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
