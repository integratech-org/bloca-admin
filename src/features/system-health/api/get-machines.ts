import { keepPreviousData, queryOptions, useQuery } from "@tanstack/react-query"

import type { QueryConfig } from "@/lib/react-query"
import {
  machineGetMachines,
  type MachineGetMachinesData,
  type PaginatedResponseSchemaMachineOut,
} from "@/client"

export const getMachines = async (
  params: MachineGetMachinesData["query"] = {}
): Promise<PaginatedResponseSchemaMachineOut> => {
  const res = await machineGetMachines({
    query: params,
    throwOnError: true,
  })
  return res.data
}

export const getMachinesQueryOptions = (
  params: MachineGetMachinesData["query"] = {}
) => {
  return queryOptions({
    queryKey: ["machines", params],
    queryFn: () => getMachines(params),
  })
}

type UseMachinesOptions = {
  params?: MachineGetMachinesData["query"]
  queryConfig?: QueryConfig<typeof getMachinesQueryOptions>
}

export const useMachines = ({
  params,
  queryConfig,
}: UseMachinesOptions = {}) => {
  return useQuery({
    ...getMachinesQueryOptions(params),
    ...queryConfig,
    placeholderData: keepPreviousData,
  })
}
