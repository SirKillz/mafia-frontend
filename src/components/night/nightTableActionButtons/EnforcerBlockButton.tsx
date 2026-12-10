"use client"

import { Button } from "@mui/material"

type Props = {
    playerId: string,
    enforcedPlayerId: string | null,
    onEnforcement: (playerId: string) => void
}

function isDisabled(playerId: string, enforcedPlayerId: string | null): boolean {
    
    // Disabled
    // If there is a currently enforced player AND that enforced player is not this player
    if (enforcedPlayerId && playerId !== enforcedPlayerId) {
        return true
    }

    return false;
}

export default function EnforcerBlockButton({playerId, enforcedPlayerId, onEnforcement}: Props) {
    return (
        <Button
            variant="contained"
            sx={{backgroundColor: "var(--enforcer)"}}
            onClick={() => onEnforcement(playerId)}
            disabled={isDisabled(playerId, enforcedPlayerId)}
        >
            {playerId !== enforcedPlayerId && "Block"}
            {playerId === enforcedPlayerId && "Undo"}
        </Button>
    )
}