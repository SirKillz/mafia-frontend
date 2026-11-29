import {Player, PlayerRoleUpdatePayload} from '../types/player'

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

function getPlayerById(id: string): Player | undefined {
    return PLAYERS.find(player => player.id === id);
}

function updatePlayerRoles(roleUpdates: PlayerRoleUpdatePayload[]) {
    roleUpdates.forEach(update => {
        const player = getPlayerById(update.playerId);
        if (player) {
            player.role = update.role;
        }
    })
}

function killPlayersByIds(playerIds: string[]) {
    playerIds.forEach(id => {
        const player = getPlayerById(id);
        if (player) {
            player.isAlive = false;
        }
    })
}

export { 
    createPlayers, 
    getPlayerNames,
    getPlayerById,
    updatePlayerRoles,
    killPlayersByIds
}