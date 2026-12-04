import { GAME } from '../objModules/mafiaGame'
import { PLAYERS } from '../objModules/players';

import { killPlayersByIds } from './player';

function getVoteMajority() {
    if (GAME.aliveCount - 1 % 2 === 0) {
        return ((GAME.aliveCount - 1) / 2) + 1;
    } else {
        return Math.ceil(GAME.aliveCount / 2);
    }
}

function getAliveMafiaCount(): number {
    return PLAYERS.filter(player => player.isMafia === true && player.isAlive === true).length
}

function updatePlayerCounts() {
    let aliveCount = 0;
    let innocentCount = 0;
    let mafiaCount = 0;

    PLAYERS.forEach(player => {

        // Update Alive Count
        if (player.isAlive) {
            aliveCount++;
        }

        // Update Innocent Alive Players
        if (player.isAlive && player.isInnocent) {
            innocentCount++;
        }

        // Update Mafia Alive Players
        if (player.isAlive && player.isMafia) {
            mafiaCount++;
        }

        GAME.aliveCount = aliveCount;
        GAME.innocentCount = innocentCount;
        GAME.currentMafiaCount = mafiaCount;
    })
}

function updateMafiaKillPower() {
    if (GAME.currentMafiaKillPower > 1) {
        if (GAME.startingMafiaCount != GAME.currentMafiaCount) {
            GAME.currentMafiaKillPower--;
        }
    }
}

function performDaytimeRoutine(votedPlayer: string | null, attorneyDefenseUsed: boolean = false) {

    // Start by killing off any players that were voted off during the day
    if (votedPlayer) {
        killPlayersByIds([votedPlayer]);
    }

    // Increment the Days Surived Count for players that are still alive
    PLAYERS.forEach(player => {
        if (player.isAlive) {
            player.daysSurvived++;
        }
    })

    // Update the overall Player Alive Count, Innocent Alive Count, and Mafia Alive Count
    updatePlayerCounts();

    // Update the Mafia's Kill Power
    updateMafiaKillPower();

    // Update whether the Attorney used their 1 defense during the day
    GAME.attorneyHasDefended = attorneyDefenseUsed;

    // Update the Day Count by 1
    GAME.dayCount++;

    // Change the Game Phase to Night
    GAME.gamePhase = "night";

}

export {
    getVoteMajority,
    getAliveMafiaCount,
    updatePlayerCounts,
    performDaytimeRoutine
}