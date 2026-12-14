import { create } from "zustand";
import type { GameInfo } from "../types/GameInfo";

type LibraryState = {
    isUpdated: boolean,
    games: GameInfo[],
    setUpdated: (update: boolean) => void,
    setGames: (games: GameInfo[]) => void
}

export const useLibraryStore = create<LibraryState>()(
    (set) => ({
        isUpdated: true,
        games: [],
        setUpdated: (update) => set(() => ({
            isUpdated: update
        })),
        setGames: (games: GameInfo[]) => set(() => ({
            games: games
        }))
    }),
)