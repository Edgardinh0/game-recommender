import {create} from 'zustand'
import { persist } from 'zustand/middleware'

type UserInfo = {
    username: string | null
    testVector: string | null
    setUsername: (username: string) => void
    setTestVector: (testVector: string) => void
    clearInfo: () => void
}

export const useUserInfoStore = create<UserInfo>()(
    persist(
        (set) => ({
            username: null,
            testVector: null,
            setUsername: (username: string) => set({username: username}),
            setTestVector: (testVector: string) => set({testVector: testVector}),
            clearInfo: () => set({username: null, testVector: null})
        }), 
        {
            name: 'user-info-storage'
        }
    )
)