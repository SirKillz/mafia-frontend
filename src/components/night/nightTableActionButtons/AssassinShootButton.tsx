"use client"

import { Button } from "@mui/material"

type Props = {
    playerId: string
    assassinShotPlayerId: string | null
    onAssassinShot: (playerId: string) => void
}

function isDisabled(playerId: string, assassinShotPlayerId: string | null): boolean {

    // There's a current medic save and it is not this player
    if (assassinShotPlayerId && assassinShotPlayerId !== playerId) {
        return true
    }

    return false
}

function getButtonText(playerId: string, assassinShotPlayerId: string | null): string {

    // There's a current assassin shot and its not this player
    if (assassinShotPlayerId && assassinShotPlayerId === playerId) {
        return "Undo"
    }

    return "Kill"
}

export default function AssassinShootButton({playerId, assassinShotPlayerId, onAssassinShot}: Props) {
    return (
        <Button
            variant="contained"
            sx={{backgroundColor: "var(--assassin)"}}
            disabled={isDisabled(playerId, assassinShotPlayerId)}
            onClick={() => onAssassinShot(playerId)}
        >
            {getButtonText(playerId, assassinShotPlayerId)}
        </Button>
    )
}

