type LastNightRoutine = {
    deaths: string[]
    silencedPlayer: string | null
}

export type MafiaGame = {
    gamePhase: "day" | "night"
    aliveCount: number
    innocentCount: number
    startingMafiaCount: number
    currentMafiaCount: number
    dayCount: number
    nightCount: number
    
    initialMafiaKillPower: number
    currentMafiaKillPower: number

    previousMedicSave: string | null // playerId
    previousEnforcerBlock: string | null //playerId
    previousBossSilence: string | null

    consiHasChecked: boolean
    assassinHasShot: boolean
    attorneyHasDefended: boolean

    lastNightRoutine: LastNightRoutine

    winningTeam: null | "Innocent" | "Mafia"
}