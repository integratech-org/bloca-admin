import { keepPreviousData, queryOptions, useQuery } from "@tanstack/react-query"
import type { QueryConfig } from "@/lib/react-query"
import {
  usersGetUsers,
  type UsersGetUsersData,
  type PaginatedResponseSchemaUserOut,
} from "@/client"

export const getUsers = async (
  params: UsersGetUsersData["query"] = {}
): Promise<PaginatedResponseSchemaUserOut> => {
  const res = await usersGetUsers({
    query: params,
    throwOnError: true,
  })
  return res.data
}

export const getUsersQueryOptions = (
  params: UsersGetUsersData["query"] = {}
) => {
  return queryOptions({
    queryKey: ["users", params],
    queryFn: () => getUsers(params),
  })
}

type UseUsersOptions = {
  params?: UsersGetUsersData["query"]
  queryConfig?: QueryConfig<typeof getUsersQueryOptions>
}

export const useUsers = ({ params, queryConfig }: UseUsersOptions = {}) => {
  return useQuery({
    ...getUsersQueryOptions(params),
    ...queryConfig,
    placeholderData: keepPreviousData,
  })
}
