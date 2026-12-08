"use client";

import { Button } from "@mui/material";

import { GAME } from "@/game/objModules/mafiaGame";

type Props = {
    playerId: string,
    mafiaKilledPlayerIds: string[]
    onMafiaKill: (playerId: string) => void
}

function isDisabled(playerId: string, mafiaKilledPlayerIds: string[]): boolean {

    // Disabled: 
    // Mafia Kill Count === Length of Mafia Killed Player Ids AND this player's ID is not in the array
    if (
        GAME.currentMafiaKillPower === mafiaKilledPlayerIds.length
        && !mafiaKilledPlayerIds.includes(playerId)
    ) {
        return true
    }

    return false
}

export default function MafiaKillButton({playerId, mafiaKilledPlayerIds, onMafiaKill}: Props) {
    return (
        <Button
            onClick={() => onMafiaKill(playerId)}
            variant="contained"
            sx={{backgroundColor: "var(--mafia)"}}
            disabled={isDisabled(playerId, mafiaKilledPlayerIds)}
        >
            {mafiaKilledPlayerIds.includes(playerId) ? "Undo" : "Kill"}
        </Button>
    )
}