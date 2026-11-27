import { create } from "zustand";

type GameView = "Player Entry" | "Role Entry" | "Day" | "Night" | "Night Results" | "Innocent Victory" | "Mafia Victory"

type GameViewStore = {
    view: GameView
    updateView: (newView: GameView) => void
}

const useGameViewStore = create<GameViewStore>((set) => ({
    view: "Player Entry",
    updateView: (newView: GameView) => set({ view: newView }),
}))

export default useGameViewStore;