import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { useAuthStore } from '../stores/AuthStore'
import { redirect } from '@tanstack/react-router'

const api: AxiosInstance = axios.create({
    baseURL: 'http://localhost:3000',
    timeout: 5000,
    withCredentials: true
})

api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().token

    if (token !== null) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

api.interceptors.response.use(
    (response) => response,
    async (error: any) => {
        //save previous request
        const originalRequest = error.config

        if (originalRequest.url.includes('/auth/refresh')) {
            return Promise.reject(error)
        }

        //check if we got error 401 and didnt repeat this request
        if(error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true

            try {
                const refreshResponse = await api.post('/api/auth/refresh', {}, {
                    withCredentials: true
                })

                const newAccessToken = refreshResponse.data.token

                const updateToken = useAuthStore.getState().updateToken

                updateToken(newAccessToken)

                //Update original request header
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

                return api(originalRequest)
            } catch (refreshError) {
                const removeToken = useAuthStore.getState().removeToken

                removeToken()
                
                window.location.replace('/login')

                return Promise.reject(refreshError)
            }
        }

        return Promise.reject(error)
    }
)
export default api