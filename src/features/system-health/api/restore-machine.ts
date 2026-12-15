import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getMachinesQueryOptions } from "./get-machines"
import { machineRestoreMachine } from "@/client"

export type RestoreMachineDTO = {
  machineId: string
}

export const restoreMachine = async ({ machineId }: RestoreMachineDTO) => {
  const res = await machineRestoreMachine({
    path: {
      machine_id: machineId,
    },
  })
  return res.data
}

type UseRestoreMachineOptions = {
  mutationConfig?: MutationConfig<typeof restoreMachine>
}

export const useRestoreMachine = ({
  mutationConfig,
}: UseRestoreMachineOptions = {}) => {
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
    mutationFn: restoreMachine,
  })
}
