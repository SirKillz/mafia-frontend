"use client";

import { Button } from "@mui/material";

type Props = {
    playerId: string
    spyCheckedPlayerId: string | null
    onSpyCheck: (playerId: string) => void
}

function isDisabled(playerId: string, spyCheckedPlayerId: string | null): boolean {
    
    // Disabled
    // If there's a spy checked player and it is not this player
    if (spyCheckedPlayerId && playerId !== spyCheckedPlayerId) {
        return true
    }

    return false
}

function getButtonText(playerId: string, spyCheckedPlayerId: string | null): string {
    // Toggle Undo if player === currently checked player
    if (playerId === spyCheckedPlayerId) {
        return "Undo"
    }

    return "Check"
}

export default function SpyCheckButton({playerId, spyCheckedPlayerId, onSpyCheck}: Props) {
    return (
        <Button
            variant="contained"
            sx={{backgroundColor: "var(--spy)"}}
            disabled={isDisabled(playerId, spyCheckedPlayerId)}
            onClick={() => onSpyCheck(playerId)}
        >
            {getButtonText(playerId, spyCheckedPlayerId)}
        </Button>
    )
}