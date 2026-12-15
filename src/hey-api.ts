import type { CreateClientConfig } from "./client/client.gen"
import { api } from "./lib/api-client"

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  axios: api,
  throwOnError: true,
})
