"use client";

import { Button } from "@mui/material";

type Props = {
    playerId: string,
    onConsiCheck: (playerId: string) => void
}

export default function ConsiCheckButton({playerId, onConsiCheck}: Props) {

    return (
        <Button
            variant="contained"
            sx={{backgroundColor: "var(--consigliere)"}}
            onClick={() => onConsiCheck(playerId)}
        >
            Consi Check
        </Button>
    )
}