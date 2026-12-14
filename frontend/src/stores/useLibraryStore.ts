import { create } from "zustand";
import type { GameInfo } from "../types/GameInfo";

type LibraryState = {
    isUpdated: boolean,
    games: GameInfo[] | null,
    setUpdated: () => void,
    setGames: (games: GameInfo[]) => void
}

export const useLibraryStore = create<LibraryState>()(
    (set) => ({
        isUpdated: true,
        games: null,
        setUpdated: () => set((state) => ({
            isUpdated: !state.isUpdated
        })),
        setGames: (games: GameInfo[]) => set(() => ({
            games: games
        }))
    }),
)