import {Player, PlayerRoleUpdatePayload} from '../types/player'

import { PLAYERS } from '../objModules/players'

import { Role } from '../types/role'

const ALL_MAFIA_ROLES = ['Mafia', 'Mafia Boss', 'Consigliere', 'Enforcer']
const SPECIAL_MAFIA_ROLES = ['Mafia Boss', 'Consigliere', 'Enforcer']
const SPECIAL_INNOCENT_ROLES = ['Spy', 'Medic', 'Assassin', 'Attorney', 'Guild Member', 'Undercover Cop']

function createDebugPlayers() {
    const players: Player[] = [
        {
            name: "Nick Killeen",
            id: crypto.randomUUID(),
            role: "Consigliere",
            isAlive: true,
            canPerformAction: true, 
            daysSurvived: 0,
            nightsSurvived: 0,
            isInnocent: false,
            isMafia: true,
            isSpecialInnocent: false,
            isSpecialMafia: true,
            spyMafiaHitPercentage: [],
            medicSavePercentage: [],
            medicSelfSavePercentage: [],
            assassinHitPercentage: []
        },
        {
            name: "Ryan O'Meara",
            id: crypto.randomUUID(),
            role: "Mafia Boss",
            isAlive: true,
            canPerformAction: true, 
            daysSurvived: 0,
            nightsSurvived: 0,
            isInnocent: false,
            isMafia: true,
            isSpecialInnocent: false,
            isSpecialMafia: true,
            spyMafiaHitPercentage: [],
            medicSavePercentage: [],
            medicSelfSavePercentage: [],
            assassinHitPercentage: []
        },
        {
            name: "Luke Hecht",
            id: crypto.randomUUID(),
            role: "Enforcer",
            isAlive: true,
            canPerformAction: true, 
            daysSurvived: 0,
            nightsSurvived: 0,
            isInnocent: false,
            isMafia: true,
            isSpecialInnocent: false,
            isSpecialMafia: true,
            spyMafiaHitPercentage: [],
            medicSavePercentage: [],
            medicSelfSavePercentage: [],
            assassinHitPercentage: []
        },
        {
            name: "Connor Burns",
            id: crypto.randomUUID(),
            role: "Spy",
            isAlive: true,
            canPerformAction: true, 
            daysSurvived: 0,
            nightsSurvived: 0,
            isInnocent: true,
            isMafia: false,
            isSpecialInnocent: true,
            isSpecialMafia: false,
            spyMafiaHitPercentage: [],
            medicSavePercentage: [],
            medicSelfSavePercentage: [],
            assassinHitPercentage: []
        },
        {
            name: "Colin Leschman",
            id: crypto.randomUUID(),
            role: "Medic",
            isAlive: true,
            canPerformAction: true, 
            daysSurvived: 0,
            nightsSurvived: 0,
            isInnocent: true,
            isMafia: false,
            isSpecialInnocent: true,
            isSpecialMafia: false,
            spyMafiaHitPercentage: [],
            medicSavePercentage: [],
            medicSelfSavePercentage: [],
            assassinHitPercentage: []
        },
        {
            name: "Cole Bateman",
            id: crypto.randomUUID(),
            role: "Assassin",
            isAlive: true,
            canPerformAction: true, 
            daysSurvived: 0,
            nightsSurvived: 0,
            isInnocent: true,
            isMafia: false,
            isSpecialInnocent: true,
            isSpecialMafia: false,
            spyMafiaHitPercentage: [],
            medicSavePercentage: [],
            medicSelfSavePercentage: [],
            assassinHitPercentage: []
        },
        {
            name: "Mike Bovard",
            id: crypto.randomUUID(),
            role: "Innocent",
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
            assassinHitPercentage: []
        },
        {
            name: "Matt Bovard",
            id: crypto.randomUUID(),
            role: "Innocent",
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
            assassinHitPercentage: []
        },
        {
            name: "Curt Hasan",
            id: crypto.randomUUID(),
            role: "Attorney",
            isAlive: true,
            canPerformAction: true, 
            daysSurvived: 0,
            nightsSurvived: 0,
            isInnocent: true,
            isMafia: false,
            isSpecialInnocent: true,
            isSpecialMafia: false,
            spyMafiaHitPercentage: [],
            medicSavePercentage: [],
            medicSelfSavePercentage: [],
            assassinHitPercentage: []
        },
    ]

    PLAYERS.length = 0 // Clear the existing players
    PLAYERS.push(...players) // Add the new players to the PLAYERS array

}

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

function getPlayersByRole(role: Role): Player[] {
    return PLAYERS.filter(player => player.role === role);
}

function getPlayerByRole(role: Role): Player | undefined {
    return PLAYERS.find(player => player.role === role);
}

function playerRoleIsAlive(role: Role): boolean {
    const player = PLAYERS.find(player => player.role === role && player.isAlive);
    if (player) return true

    return false;
}

function updatePlayerRoles(roleUpdates: PlayerRoleUpdatePayload[]) {
    roleUpdates.forEach(update => {
        const player = getPlayerById(update.playerId);
        if (player) {

            // Start by updating the role
            player.role = update.role;

            // Update isMafia flag for Mafia Role
            if (ALL_MAFIA_ROLES.includes(player.role)) {
                player.isMafia = true;
                player.isInnocent = false;
            }

            // Update isSpecialMafia Flag
            if (player.isMafia && SPECIAL_MAFIA_ROLES.includes(player.role)) {
                player.isSpecialMafia = true;
            }

            // Update is Special Innocent Flag
            if (player.isInnocent && SPECIAL_INNOCENT_ROLES.includes(player.role)) {
                player.isSpecialInnocent = true;
            }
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
    createDebugPlayers,
    createPlayers, 
    getPlayerNames,
    getPlayerById,
    getPlayersByRole,
    getPlayerByRole,
    playerRoleIsAlive,
    updatePlayerRoles,
    killPlayersByIds,
}