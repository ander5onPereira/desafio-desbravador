
import axios from "axios"

export function getAPIClient() {
  const baseURL = import.meta.env.VITE_API_URL || "https://api.github.com"
  const token = import.meta.env.VITE_GITHUB_TOKEN

  const api = axios.create({
    baseURL,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    timeout: 10000, // 10s
  })

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        const { status, data } = error.response
        const message = data?.message || error.message || "Erro na requisição"
        return Promise.reject(new Error(`API error: ${status} - ${message}`))
      }
      if (error.request) {
        return Promise.reject(new Error("Nenhuma resposta recebida do servidor"))
      }
      return Promise.reject(new Error(error.message))
    }
  )

  return api
}
