"use client";

import { getPlayerById } from "@/game/services/player";
import FullScreenPopUp from "../common/FullScreenPopUp";

type Props = {
    playerId: string,
    onClose: () => void
}

function playerIsSpecialInnocent(playerId: string): boolean {

    const player = getPlayerById(playerId)
    if (player && player.isSpecialInnocent) {
        return true
    }

    return false
}

export default function ConsiCheckResult({playerId, onClose}: Props) {

    const isSpecialInnocent = playerIsSpecialInnocent(playerId);

    return (
        <FullScreenPopUp 
            backgroundColor={isSpecialInnocent ? "var(--special-innocent)" : "var(--innocent)"}
            textColor="black"
            text={isSpecialInnocent ? "Special Innocent" : "Regular Innocent"}
            onClose={onClose}
        />
    )
}
