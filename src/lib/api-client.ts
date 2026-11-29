import Axios, { type InternalAxiosRequestConfig } from "axios"

// import { useNotifications } from "@/components/ui/notifications"
import { env } from "@/config/env"
import { getCSRFToken } from "./django"
// import { paths } from "@/config/paths"

async function authRequestInterceptor(config: InternalAxiosRequestConfig) {
  if (config.headers) {
    config.headers.Accept = "application/json"
  }
  config.withCredentials = true

  if (
    ["GET", "HEAD", "OPTIONS", "TRACE"].includes(
      config.method?.toLowerCase() ?? "get"
    )
  ) {
    return config
  }

  let token = getCSRFToken()
  if (!token) {
    await Axios.get(`${env.API_URL}/_allauth/browser/v1/config`, {
      withCredentials: true,
    })
    token = getCSRFToken()
  }
  if (token) {
    config.headers["X-CSRFToken"] = token
  }

  return config
}

export const api = Axios.create({
  baseURL: env.API_URL,
})

api.interceptors.request.use(authRequestInterceptor)
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    // TODO: handle errors and show notifications
    // const message = error.response?.data?.message || error.message
    // useNotifications.getState().addNotification({
    //   type: "error",
    //   title: "Error",
    //   message,
    // })
    //
    // TODO: handle 401 errors and redirect to login page
    // if (error.response?.status === 401) {
    //   const searchParams = new URLSearchParams()
    //   const redirectTo =
    //     searchParams.get("redirectTo") || window.location.pathname
    //   window.location.href = paths.auth.login.getHref(redirectTo)
    // }

    return Promise.reject(error)
  }
)
