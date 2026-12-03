"use client";

import { Button } from "@mui/material";

type Props = {
    playerId: string
    votedPlayerId: string | null
    onVoteToggle: (playerId: string) => void
}

function isToggled(votedPlayerId: string | null, playerId: string): boolean {

    // This means the currently toggled voted for player is equal to the player for this row
    if (votedPlayerId && votedPlayerId === playerId) {
        return true
    }

    return false
}

function isDisabled(votedPlayerId: string | null, playerId: string): boolean {
    return votedPlayerId !== null && votedPlayerId !== playerId;
}

export default function VoteButton({playerId, votedPlayerId, onVoteToggle}: Props) {

    return (
        <Button
            variant="contained"
            sx={{
                backgroundColor: isToggled(votedPlayerId, playerId) 
                    ? "var(--mafia)" 
                    : "var(--assassin)"
            }}
            onClick={() => onVoteToggle(playerId)}
            disabled={isDisabled(votedPlayerId, playerId)}
        >
            {
                isToggled(votedPlayerId, playerId)
                    ? "Undo?"
                    : "Vote Off"
            }
        </Button>
    )
}
