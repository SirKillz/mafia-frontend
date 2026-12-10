"use client"

import { GAME } from "@/game/objModules/mafiaGame"

import { Button } from "@mui/material"

type Props = {
    playerId: string,
    enforcedPlayerId: string | null,
    onEnforcement: (playerId: string) => void
}

function isDisabled(playerId: string, enforcedPlayerId: string | null): boolean {
    
    // Disabled
    // This player matches the previous enforcer blocked player
    if (playerId === GAME.previousEnforcerBlock) {
        return true
    }

    // Disabled
    // If there is a currently enforced player AND that enforced player is not this player
    if (enforcedPlayerId && playerId !== enforcedPlayerId) {
        return true
    }

    return false;
}

function getButtonText(playerId: string, enforcedPlayerId: string | null): string {

    // This player is the previously blocked player
    if (playerId === GAME.previousEnforcerBlock) {
        return "Previously Blocked"
    }

    // This player is the currently blocked player this round : Undo
    if (playerId === enforcedPlayerId) {
        return "Undo"
    }

    return "Block"

}

export default function EnforcerBlockButton({playerId, enforcedPlayerId, onEnforcement}: Props) {
    return (
        <Button
            variant="contained"
            sx={{backgroundColor: "var(--enforcer)"}}
            onClick={() => onEnforcement(playerId)}
            disabled={isDisabled(playerId, enforcedPlayerId)}
        >
           {getButtonText(playerId, enforcedPlayerId)}
        </Button>
    )
}