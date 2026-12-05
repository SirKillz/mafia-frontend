"use client";

import { useState } from "react";
import { Alert, Stack, Box, Typography, Select, MenuItem, Button } from "@mui/material";

import useGameViewStore from "@/store/gameViewStore";

import DynamicPage from "../common/DynamicPage";
import ViewTitle from "../common/ViewTitle";

import { PLAYERS } from "@/game/objModules/players";
import type { Player } from "@/game/types/player";

import { updatePlayerRoles } from "@/game/services/player";
import { updatePlayerCounts } from "@/game/services/game";

function RoleGuide() {
    return (
        <Stack
            direction="row"
            useFlexGap
            sx={{
                width: "100%",
                maxWidth: 800,
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 1,
            }}
        >
            <Box
                sx={{
                    padding: { xs: "0.65rem", sm: "1rem" },
                    border: "1px solid white",
                    color: "white",
                    overflowWrap: "anywhere",
                    backgroundColor: "var(--consigliere)"
                }}
            >
                Consigliere
            </Box>

            <Box
                sx={{
                    padding: { xs: "0.65rem", sm: "1rem" },
                    border: "1px solid white",
                    color: "white",
                    overflowWrap: "anywhere",
                    backgroundColor: "var(--mafia-boss)"
                }}
            >
                Mafia Boss
            </Box>

            <Box
                sx={{
                    padding: { xs: "0.65rem", sm: "1rem" },
                    border: "1px solid white",
                    color: "white",
                    overflowWrap: "anywhere",
                    backgroundColor: "var(--enforcer)"
                }}
            >
                Enforcer
            </Box>

            <Box
                sx={{
                    padding: { xs: "0.65rem", sm: "1rem" },
                    border: "1px solid white",
                    color: "white",
                    overflowWrap: "anywhere",
                    backgroundColor: "var(--mafia)"
                }}
            >
                Mafia
            </Box>

            <Box
                sx={{
                    padding: { xs: "0.65rem", sm: "1rem" },
                    border: "1px solid white",
                    color: "white",
                    overflowWrap: "anywhere",
                    backgroundColor: "var(--cop)"
                }}
            >
                Undercover Cop
            </Box>

            <Box
                sx={{
                    padding: { xs: "0.65rem", sm: "1rem" },
                    border: "1px solid white",
                    color: "white",
                    overflowWrap: "anywhere",
                    backgroundColor: "var(--spy)"
                }}
            >
                Spy
            </Box>

            <Box
                sx={{
                    padding: { xs: "0.65rem", sm: "1rem" },
                    border: "1px solid white",
                    color: "white",
                    overflowWrap: "anywhere",
                    backgroundColor: "var(--medic)"
                }}
            >
                Medic
            </Box>

            <Box
                sx={{
                    padding: { xs: "0.65rem", sm: "1rem" },
                    border: "1px solid white",
                    color: "white",
                    overflowWrap: "anywhere",
                    backgroundColor: "var(--assassin)"
                }}
            >
                Assassin
            </Box>

            <Box
                sx={{
                    padding: { xs: "0.65rem", sm: "1rem" },
                    border: "1px solid white",
                    color: "white",
                    overflowWrap: "anywhere",
                    backgroundColor: "var(--attorney)"
                }}
            >
                Attorney
            </Box>

            <Box
                sx={{
                    padding: { xs: "0.65rem", sm: "1rem" },
                    border: "1px solid white",
                    color: "white",
                    overflowWrap: "anywhere",
                    backgroundColor: "var(--guild-member)"
                }}
            >
                Guild Member
            </Box>
        </Stack>
    )
}

const roles = [
    "Innocent",
    "Spy",
    "Medic",
    "Assassin",
    "Attorney",
    "Guild Member",
    "Undercover Cop",
    "Mafia",
    "Mafia Boss",
    "Consigliere",
    "Enforcer"
]

function getRoleColor(role: Player["role"]) {
    switch (role) {
        case "Innocent":
            return "var(--innocent)";
        case "Spy":
            return "var(--spy)";
        case "Medic":
            return "var(--medic)";
        case "Assassin":
            return "var(--assassin)";
        case "Attorney":
            return "var(--attorney)";
        case "Guild Member":
            return "var(--guild-member)";
        case "Undercover Cop":
            return "var(--cop)";
        case "Mafia":
            return "var(--mafia)";
        case "Mafia Boss":
            return "var(--mafia-boss)";
        case "Consigliere":
            return "var(--consigliere)";
        case "Enforcer":
            return "var(--enforcer)";

        default:
            return "var(--innocent)";
    }
}

export default function RoleEntryView() {
    const [selectedRoles, setSelectedRoles] = useState<Record<string, Player["role"]>>(
        () => Object.fromEntries(PLAYERS.map((player) => [player.id, player.role]))
    );

    const updateView = useGameViewStore(state => state.updateView);

    return (
        <DynamicPage
            backgroundColor="var(--mafia)"
        >
            <ViewTitle title="Player Role Selection" />
            <Button 
                variant="contained"
                onClick={() => updateView("Player Entry")}
            >
                Back to Player Entry
            </Button>
            <Alert
                severity="info"
                sx={{
                    width: "100%",
                    maxWidth: 800,
                    boxSizing: "border-box",
                    alignItems: "flex-start",
                    textAlign: "center",
                    "& .MuiAlert-message": {
                        minWidth: 0,
                        whiteSpace: "normal",
                        overflowWrap: "anywhere",
                    },
                }}
            >
                Here are all the possible roles and the order players should lift their head for identification:
            </Alert>
            <RoleGuide />

            <Stack
                component="form"
                spacing={1.5}
                sx={{
                    width: "100%",
                    maxWidth: 800,
                    alignItems: { xs: "stretch", sm: "center" },
                }}

                // FORM SUBMISSION
                onSubmit={(event) => {
                    event.preventDefault();
                    const playerRoleUpdates = PLAYERS.map((player) => ({
                        playerId: player.id,
                        role: selectedRoles[player.id],
                    }));

                    console.log(playerRoleUpdates);

                    // Update Player Roles
                    updatePlayerRoles(playerRoleUpdates);

                    // Update the initial Player Counts to properly display during "Day 0"
                    updatePlayerCounts();

                    // Transition to Daytime
                    updateView("Day");
                }}
            >
                {PLAYERS.map((player) => {
                    return (
                        <Stack
                            direction="row"
                            key={player.id}
                            sx={{
                                display: "grid",
                                gridTemplateColumns: { xs: "minmax(0, 1fr) minmax(150px, 1.2fr)", sm: "200px 200px" },
                                columnGap: { xs: 1, sm: 2 },
                                alignItems: "center",
                                width: { xs: "100%", sm: "fit-content" },
                            }}
                        >
                            <Typography
                               sx={{
                                    color: "white",
                                    fontFamily: "var(--font-special-elite)",
                                    minWidth: 0,
                                    overflowWrap: "anywhere",
                               }}
                            >
                               {player.name}
                            </Typography>

                            <Select
                                id={player.id}
                                value={selectedRoles[player.id] ?? player.role}
                                sx={{
                                    width: "100%",
                                    minWidth: 0,
                                    color: "white",
                                    backgroundColor: getRoleColor(selectedRoles[player.id] ?? player.role),
                                    "& .MuiSelect-icon": { color: "white" },
                                    "& .MuiOutlinedInput-notchedOutline": { borderColor: "white" },
                                    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "white" },
                                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "white" },
                                }}
                                onChange={(event) => {
                                    setSelectedRoles((current) => ({
                                        ...current,
                                        [player.id]: event.target.value as Player["role"],
                                    }));
                                }}
                            >
                                {roles.map(role => {
                                    return (
                                        <MenuItem key={role} value={role}>{role}</MenuItem>
                                    )
                                })}
                            </Select>

                        </Stack>
                    )
                })}
                <Button type="submit" variant="contained" sx={{ alignSelf: { xs: "flex-start", sm: "center", color: "black", backgroundColor: "var(--day)" } }}>
                    Daytime
                </Button>
            </Stack>

        </DynamicPage>
    )
}
