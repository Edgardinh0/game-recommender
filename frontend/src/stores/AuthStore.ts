import {create} from 'zustand'

interface AuthState {
    token: string | null,
    updateToken: (token: string) => void,
    removeToken: () => void
}

export const useAuthStore = create<AuthState>()(
    (set) => ({
        token: null,
        updateToken: (token: string) => set({token: token}),
        removeToken: async () => {
            set({token: null})
        }
    })
)
