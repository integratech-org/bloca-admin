import { defineConfig } from "@hey-api/openapi-ts"

export default defineConfig({
  input: "http://localhost:8000/api/openapi.json",
  output: {
    path: "./src/client",
    postProcess: ["prettier"],
  },
  plugins: [
    {
      name: "@hey-api/client-axios",
      runtimeConfigPath: "./src/hey-api",
    },
    "@hey-api/typescript",
    "@hey-api/sdk",
  ],
})
