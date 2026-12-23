import { configureAuth } from "react-query-auth"
import { getAuth, login, logout, type LoginPayload } from "./allauth"
import { z } from "zod"
import { usersGetMe } from "@/client"

export const userKey = ["authenticated-user"]

export async function userFn() {
  const res = await getAuth()
  if (res.status !== 200 || !res.meta.is_authenticated) return null

  return (await usersGetMe({ throwOnError: true })).data
}

export const signInInputSchema = z.object({
  email: z.email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
})

async function loginFn(payload: LoginPayload) {
  const res = await login(payload)
  if (res.status !== 200) throw res

  return (await usersGetMe({ throwOnError: true })).data
}

async function logoutFn() {
  await logout()
}

async function registerFn() {
  return null
}

const authConfig = {
  userKey,
  userFn,
  loginFn,
  logoutFn,
  registerFn,
}

export const { useUser, useLogin, useLogout, AuthLoader } =
  configureAuth(authConfig)
