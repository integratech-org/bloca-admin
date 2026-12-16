import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getMachinesQueryOptions } from "./get-machines"
import { machineDeleteMachine } from "@/client"

export type DeleteMachineDTO = {
  machineId: string
}

export const deleteMachine = async ({ machineId }: DeleteMachineDTO) => {
  const res = await machineDeleteMachine({
    path: {
      machine_id: machineId,
    },
  })
  return res.data
}

type UseDeleteMachineOptions = {
  mutationConfig?: MutationConfig<typeof deleteMachine>
}

export const useDeleteMachine = ({
  mutationConfig,
}: UseDeleteMachineOptions = {}) => {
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
    mutationFn: deleteMachine,
  })
}
