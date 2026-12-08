import { GAME } from '../objModules/mafiaGame'
import { PLAYERS } from '../objModules/players';

import { killPlayersByIds, getPlayerById } from './player';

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

function performNightRoutine(
    mafiaKilledPlayerIds: string[],
    assassinatedPlayerId: string | null,
    medicSavedPlayerId: string | null,
    enforcedPlayerId: string | null,
    silencedPlayerId: string | null,
    consiHasChecked: boolean,
    assassinHasShot: boolean,
    spyCheckedPlayerId: string | null
) {

    // All Killed Player Ids = Mafia Kills + Assassin Kills
    let allKilledPlayerIds = mafiaKilledPlayerIds;
    if (assassinatedPlayerId) {
        allKilledPlayerIds.push(assassinatedPlayerId)
    }

    // Medic Save Handling: 
    // Update Previous Medic Save
    // Remove Saved Player from projected kills
    if (medicSavedPlayerId) {
        GAME.previousMedicSave = medicSavedPlayerId;
        allKilledPlayerIds = allKilledPlayerIds.filter(id => id !== medicSavedPlayerId);
    } else {
        GAME.previousMedicSave = null;
    }

    // Officially Kill Remaining Players in Kill Array AFTER Medic Save applied
    killPlayersByIds(allKilledPlayerIds);

    // Update Night Count for each alive player
    PLAYERS.forEach(player => {
        if (player.isAlive) {
            player.nightsSurvived++;
        }
    })

    // Enforced Player Handling
    // Set Previous block to avoid back to back blocks on same player
    // Clear Enforcements for next night
    if (enforcedPlayerId) {
        GAME.previousEnforcerBlock = enforcedPlayerId;

        const enforcedPlayer = getPlayerById(enforcedPlayerId);
        if (enforcedPlayer) {
            enforcedPlayer.canPerformAction = true;
        }
    } else {
        GAME.previousEnforcerBlock = null;
    }

    // Boss Silence Handling
    if (silencedPlayerId) {
        GAME.previousBossSilence = silencedPlayerId;
    } else {
        GAME.previousBossSilence = null;
    }

    // Update whether the assassin has shot
    if (assassinatedPlayerId) {
        GAME.assassinHasShot = true;
    }

    // Update whether the assassin has shot
    GAME.assassinHasShot = assassinHasShot;

    // Update whether the consi has checked
    GAME.consiHasChecked = consiHasChecked;

    // Update Mafia Kill Power
    updateMafiaKillPower();

    // Update Last Night News
    GAME.lastNightRoutine.deaths = allKilledPlayerIds;
    GAME.lastNightRoutine.silencedPlayer = silencedPlayerId;

    // TODO STAT MANAGER HANDLING

    // Increment Night Count, change phase, and update view
    GAME.nightCount++;
    GAME.gamePhase = "day";
}

export {
    getVoteMajority,
    getAliveMafiaCount,
    updatePlayerCounts,
    performDaytimeRoutine,
    performNightRoutine
}