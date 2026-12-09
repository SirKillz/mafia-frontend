"use client";

import { Button } from "@mui/material";

type Props = {
    playerId: string,
    onBossSilence: (playerId: string) => void
}

export default function BossSilenceButton({playerId, onBossSilence}: Props) {
    return (
        <Button
            variant="contained"
            sx={{backgroundColor: "var(--mafia-boss)"}}
            onClick={() => onBossSilence(playerId)}
        >
            Silence
        </Button>
    )
}