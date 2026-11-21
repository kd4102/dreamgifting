import axios from 'axios'

let accessToken = null
let refreshing = null

export const setAccessToken = (t) => { accessToken = t }

export const api = axios.create({ baseURL: '/api', withCredentials: true })

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`
  return config
})

// One shared in-flight refresh. Refresh tokens rotate, so two parallel calls
// (React StrictMode, or two requests expiring together) must not both fire.
export function refreshSession() {
  if (!refreshing) {
    refreshing = axios
      .post('/api/auth/refresh', null, { withCredentials: true })
      .then((res) => {
        accessToken = res.data.accessToken
        return res.data
      })
      .finally(() => { refreshing = null })
  }
  return refreshing
}

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const { config, response } = error
    if (response?.status === 401 && config && !config._retried && !config.url.startsWith('/auth/')) {
      config._retried = true
      try {
        await refreshSession()
        return api(config)
      } catch { /* fall through to the original error */ }
    }
    return Promise.reject(error)
  },
)

export const errorMessage = (err) =>
  err?.response?.data?.message ?? 'Something went wrong. Check your connection and try again.'
