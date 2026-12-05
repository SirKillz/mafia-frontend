"use client";

import { Stack, Button } from "@mui/material";

import { NightRoutine } from "@/types/common";

type Props = {
    onSetNightRoutine: (routine: NightRoutine) => void
}

export default function RoleActionButtons({onSetNightRoutine}: Props) {
    return (
        <Stack
            direction="row"
            spacing={1}
        >
            <Button
                variant="contained"
                sx={{
                    backgroundColor: "var(--consigliere)",
                    fontFamily: "var(--font-special-elite)"
                }}
                onClick={() => onSetNightRoutine("Consigliere")}
            >
                Consigliere
            </Button>

            <Button
                variant="contained"
                sx={{
                    backgroundColor: "var(--mafia)",
                    fontFamily: "var(--font-special-elite)"
                }}
                onClick={() => onSetNightRoutine("Mafia")}
            >
                Mafia
            </Button>

            <Button
                variant="contained"
                sx={{
                    backgroundColor: "var(--mafia-boss)",
                    fontFamily: "var(--font-special-elite)"
                }}
                onClick={() => onSetNightRoutine("Mafia Boss")}
            >
                Mafia Boss
            </Button>

            <Button
                variant="contained"
                sx={{
                    backgroundColor: "var(--enforcer)",
                    fontFamily: "var(--font-special-elite)"
                }}
                onClick={() => onSetNightRoutine("Enforcer")}
            >
                Enforcer
            </Button>

            <Button
                variant="contained"
                sx={{
                    backgroundColor: "var(--spy)",
                    fontFamily: "var(--font-special-elite)"
                }}
                onClick={() => onSetNightRoutine("Spy")}
            >
                Spy
            </Button>

            <Button
                variant="contained"
                sx={{
                    backgroundColor: "var(--medic)",
                    fontFamily: "var(--font-special-elite)"
                }}
                onClick={() => onSetNightRoutine("Medic")}
            >
                Medic
            </Button>

            <Button
                variant="contained"
                sx={{
                    backgroundColor: "var(--assassin)",
                    fontFamily: "var(--font-special-elite)"
                }}
                onClick={() => onSetNightRoutine("Assassin")}
            >
                Assassin
            </Button>

        </Stack>
    )
}