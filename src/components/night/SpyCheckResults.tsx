"use client"

import { getPlayerById } from "@/game/services/player"

import FullScreenPopUp from "../common/FullScreenPopUp"

type Props = {
    playerId: string
    onClose: () => void
}

function isMafia(playerId: string): boolean {
    const player = getPlayerById(playerId);

    if (player && player.isMafia) {
        return true
    }

    return false
}

export default function SpyCheckResults({playerId, onClose}: Props) {
    return (
        <FullScreenPopUp
            onClose={onClose}
            backgroundColor={isMafia(playerId) ? "var(--mafia)" : "var(--innocent)"}
            textColor="black"
            text={isMafia(playerId) ? "Mafia" : "Innocent"}
        />
    )
}