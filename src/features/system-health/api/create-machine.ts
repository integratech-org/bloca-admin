import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import z from "zod"
import { getMachinesQueryOptions } from "./get-machines"
import {
  machineCreateMachine,
  type MachineCreateIn,
  type MachineCreateOut,
} from "@/client"

export const createMachineInputSchema = z.object({
  name: z
    .string()
    .min(1, "Machine name is required")
    .max(100, "Machine name must be less than 100 characters"),
  site: z.string().max(100, "Site must be less than 100 characters").optional(),
}) satisfies z.ZodType<MachineCreateIn>

export const createMachine = async ({
  data,
}: {
  data: MachineCreateIn
}): Promise<MachineCreateOut> => {
  const res = await machineCreateMachine({ body: data, throwOnError: true })
  return res.data
}

type UseCreateMachineOptions = {
  mutationConfig?: MutationConfig<typeof createMachine>
}

export const useCreateMachine = ({
  mutationConfig,
}: UseCreateMachineOptions = {}) => {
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
    mutationFn: createMachine,
  })
}
