"use client";

import FullScreenPopUp from "../common/FullScreenPopUp";

import { getPlayerById } from "@/game/services/player";

type Props = {
    playerId: string,
    onClose: () => void
}

export default function BossSilenceModal({playerId, onClose}: Props) {
    return (
        <FullScreenPopUp
            onClose={onClose}
            backgroundColor={"var(--mafia-boss)"}
            textColor="white"
            text={`Go tap on: ${getPlayerById(playerId)?.name}`}
        />
    )
}