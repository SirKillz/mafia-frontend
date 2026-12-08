"use client";

import { Box, Typography } from "@mui/material";

import { GAME } from "@/game/objModules/mafiaGame";
import { playerRoleIsAlive } from "@/game/services/player";
import { NightRoutine } from "@/types/common";

function getConsiInstructionText(): string {

    // Consi is Alive and has NOT checked
    if (playerRoleIsAlive("Consigliere") && !GAME.consiHasChecked) {
        return "Consigliere, would you like to use your 1 check to investigate a player?"
    }

    // Consi is Alive and has Checked
    if (playerRoleIsAlive("Consigliere") && GAME.consiHasChecked) {
        return "The Consigliere has already used their 1 check this game!"
    }

    // Consi is Dead
    if (!playerRoleIsAlive("Consigliere")) {
        return "The Consigliere is dead!"
    }

    return ""
}

type Props = {
    routine: NightRoutine
}

export default function InstructionBlock({routine}: Props) {

    return (
        <Box
            sx={{
                backgroundColor: "var(--consigliere)",
                borderRadius: "5px",
                padding: "10px",
                width: "100%",
                textAlign:"center"
            }}
        >
            <Typography
                sx={{color: "white", fontFamily: "var(--font-special-elite)"}}
            >
                {routine === "Consigliere" && getConsiInstructionText()}
            </Typography>
        </Box>
    )
}