import { MafiaGame } from "../types/game"

// This will be the source of truth for the game
export const GAME: MafiaGame = {
    gamePhase: "day",
    aliveCount: 0,
    innocentCount: 0,
    startingMafiaCount: 0,
    currentMafiaCount: 0,
    dayCount: 0,
    nightCount: 0,

    initialMafiaKillPower: 1,
    currentMafiaKillPower: 1,

    previousMedicSave: null,
    previousEnforcerBlock: null,
    previousBossSilence: null,

    consiHasChecked: false,
    assassinHasShot: false,
    attorneyHasDefended: false,

    lastNightRoutine: {
        deaths: [],
        silencedPlayer: null
    },

    winningTeam: null

}