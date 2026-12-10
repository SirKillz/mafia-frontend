"use client";

import { GAME } from "@/game/objModules/mafiaGame";

import { Button } from "@mui/material";

type Props = {
    playerId: string,
    bossSilencedPlayerId: string | null
    onBossSilence: (playerId: string) => void
}

function isDisabled(playerId: string, bossSilencedPlayerId: string | null): boolean {

    // Player was silenced previous night
    if (playerId === GAME.previousBossSilence) {
        return true
    }

    // There's a silenced player and it is NOT this player
    if (bossSilencedPlayerId && playerId !== bossSilencedPlayerId) {
        return true
    }

    return false
}

function getButtonText(playerId: string, bossSilencedPlayerId: string | null): string {

    // If this player was the previous night's silenced player
    if (playerId === GAME.previousBossSilence) {
        return "Previously Silenced"
    }

    // If this player === the currently silenced player: Undo
    if (playerId === bossSilencedPlayerId) {
        return "Undo"
    }

    return "Silence"
}

export default function BossSilenceButton({playerId, bossSilencedPlayerId, onBossSilence}: Props) {
    return (
        <Button
            variant="contained"
            sx={{backgroundColor: "var(--mafia-boss)"}}
            onClick={() => onBossSilence(playerId)}
            disabled={isDisabled(playerId, bossSilencedPlayerId)}
        >
            {getButtonText(playerId, bossSilencedPlayerId)}
        </Button>
    )
}