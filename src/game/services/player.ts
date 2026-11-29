import {Player} from '../types/player'

import { PLAYERS } from '../objModules/players'

function createPlayers(playerNames: string[]) {
    const players: Player[] = playerNames.map((name) => ({
        name: name,
        id: crypto.randomUUID(),
        role: 'Innocent',
        isAlive: true,
        canPerformAction: true,
        daysSurvived: 0,
        nightsSurvived: 0,
        isInnocent: true,
        isMafia: false,
        isSpecialInnocent: false,
        isSpecialMafia: false,
        spyMafiaHitPercentage: [],
        medicSavePercentage: [],
        medicSelfSavePercentage: [],
        assassinHitPercentage: [],
    }))

    PLAYERS.length = 0 // Clear the existing players
    PLAYERS.push(...players) // Add the new players to the PLAYERS array
}

function getPlayerNames(): string[] {
    return PLAYERS.map(player => player.name);
}

export { createPlayers, getPlayerNames }