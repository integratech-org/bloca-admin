import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import z from "zod"
import { getMachinesQueryOptions } from "./get-machines"
import {
  machineUpdateMachine,
  type MachineUpdateIn,
  type MachineUpdateOut,
} from "@/client"

export const updateMachineInputSchema = z.object({
  name: z
    .string()
    .min(1, "Machine name is required")
    .max(100, "Machine name must be less than 100 characters"),
  site: z.string().max(100, "Site must be less than 100 characters").optional(),
}) satisfies z.ZodType<MachineUpdateIn>

export type UpdateMachineDTO = {
  data: MachineUpdateIn
  machineId: string
}

export const updateMachine = async ({
  data,
  machineId,
}: UpdateMachineDTO): Promise<MachineUpdateOut> => {
  const res = await machineUpdateMachine({
    body: data,
    path: {
      machine_id: machineId,
    },
    throwOnError: true,
  })
  return res.data
}

type UseUpdateMachineOptions = {
  mutationConfig?: MutationConfig<typeof updateMachine>
}

export const useUpdateMachine = ({
  mutationConfig,
}: UseUpdateMachineOptions = {}) => {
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
    mutationFn: updateMachine,
  })
}
