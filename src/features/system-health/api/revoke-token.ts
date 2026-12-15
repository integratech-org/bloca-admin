import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getMachinesQueryOptions } from "./get-machines"
import { machineRevokeToken } from "@/client"

export type RevokeTokenDTO = {
  machineId: string
}

export const revokeToken = async ({ machineId }: RevokeTokenDTO) => {
  const res = await machineRevokeToken({
    path: {
      machine_id: machineId,
    },
  })
  return res.data
}

type UseRevokeTokenOptions = {
  mutationConfig?: MutationConfig<typeof revokeToken>
}

export const useRevokeToken = ({
  mutationConfig,
}: UseRevokeTokenOptions = {}) => {
  const queryClient = useQueryClient()

  const { onSuccess, ...restConfig } = mutationConfig || {}

  return useMutation({
    onSuccess: (...args) => {
      queryClient.invalidateQueries({
        queryKey: getMachinesQueryOptions().queryKey,
      })
      onSuccess?.(...args)
    },
    ...restConfig,
    mutationFn: revokeToken,
  })
}
