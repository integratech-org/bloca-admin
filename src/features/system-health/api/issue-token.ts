import type { MutationConfig } from "@/lib/react-query"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { getMachinesQueryOptions } from "./get-machines"
import { machineIssueToken, type MachineIssueTokenOut } from "@/client"

export type IssueTokenDTO = {
  machineId: string
}

export const issueToken = async ({
  machineId,
}: IssueTokenDTO): Promise<MachineIssueTokenOut> => {
  const res = await machineIssueToken({
    path: {
      machine_id: machineId,
    },
    throwOnError: true,
  })
  return res.data
}

type UseIssueTokenOptions = {
  mutationConfig?: MutationConfig<typeof issueToken>
}

export const useIssueToken = ({
  mutationConfig,
}: UseIssueTokenOptions = {}) => {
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
    mutationFn: issueToken,
  })
}
