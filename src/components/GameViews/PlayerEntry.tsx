"use client"

import { useState } from "react"
import { Box, Stack, Alert, TextField, MenuItem, Button } from "@mui/material"

import DynamicPage from "../common/DynamicPage"
import GenericLoading from "../common/GenericLoading"
import ViewTitle from "../common/ViewTitle"

import { useGetPlayers } from "@/hooks/players"
import useGameViewStore from "@/store/gameViewStore"

import { createDebugPlayers, createPlayers, getPlayerNames } from "@/game/services/player"
import { PLAYERS } from "@/game/objModules/players"
import { GAME } from "@/game/objModules/mafiaGame"


export default function PlayerEntryView() {

    const [numberOfPlayersInput, setNumberOfPlayersInput] = useState(String(getPlayerNames().length))
    const [mafiaKillPower, setMafiaKillPower] = useState<number | "">(GAME.initialMafiaKillPower)
    const [selectedPlayers, setSelectedPlayers] = useState<string[]>(getPlayerNames())
    const [newPlayerNames, setNewPlayerNames] = useState<string[]>([])
    const updateView = useGameViewStore((state) => state.updateView)

    const env = process.env.NEXT_PUBLIC_ENV;

    const {
        isPending: isGettingPlayers,
        isError: isErrorGettingPlayers,
        data: players,
    } = useGetPlayers({ enabled: true })

    const updateNumberOfPlayers = (value: string) => {
        setNumberOfPlayersInput(value)
        if (value === "") return
        const count = Math.max(0, Number.parseInt(value, 10) || 0)
        setSelectedPlayers((current) => Array.from({ length: count }, (_, index) => current[index] ?? "NEW"))
        setNewPlayerNames((current) => Array.from({ length: count }, (_, index) => current[index] ?? ""))
    }

    const numberOfPlayers = Math.max(0, Number.parseInt(numberOfPlayersInput, 10) || 0)

    const playerNames = selectedPlayers
        .map((selectedPlayer, index) => selectedPlayer === "NEW" ? newPlayerNames[index]?.trim() ?? "" : selectedPlayer)
        .filter((name) => name.length > 0)

    return (
        <DynamicPage
            backgroundColor="var(--mafia)"
        >
            <Box>
                <ViewTitle title="Player Entry & Rules"/>
            </Box>

            {env === "dev" && 
                <Button 
                    variant="contained"
                    onClick={() => {
                        createDebugPlayers();
                        GAME.initialMafiaKillPower = 2;
                        GAME.currentMafiaKillPower = 2;
                        GAME.startingMafiaCount = 3;
                        updateView("Day");
                    }}
                >
                    DEBUG
                </Button>
            }

            {isGettingPlayers &&
                <GenericLoading loadingMessage="Fetching Players..."/>
            }

            {!isGettingPlayers && isErrorGettingPlayers &&
                <Alert severity="error"
                    sx={{
                        width: "25%",
                        display: "flex",
                        justifyContent: "center",
                    }}
                >
                    Error fetching players!
                </Alert>}

            <Stack
                component="form"
                spacing={2}
                sx={{
                    mt: 3,
                    width: "100%",
                    maxWidth: 800,
                    "& .MuiInputLabel-root": { color: "white" },
                    "& .MuiInputBase-input": { color: "white" },
                    "& .MuiSelect-icon": { color: "white" },
                    "& .MuiOutlinedInput-notchedOutline": { borderColor: "white" },
                    "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": { borderColor: "white" },
                    "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "white" },
                    "& .MuiInputLabel-root.Mui-focused": { color: "white" },
                }}

                // Handle form submission
                onSubmit={(event) => {
                    event.preventDefault()

                    // Create the players
                    createPlayers(playerNames)
                    console.log(PLAYERS)

                    // Update the Kill Power
                    GAME.initialMafiaKillPower = Number(mafiaKillPower);
                    GAME.currentMafiaKillPower = Number(mafiaKillPower);

                    // Progress to the Role Entry view
                    updateView("Role Entry");
                }}
            >
                <TextField
                    label="Number Of Players"
                    type="number"
                    value={numberOfPlayersInput}
                    onChange={(event) => updateNumberOfPlayers(event.target.value)}
                    slotProps={{ htmlInput: { min: 0, step: 1 } }}
                />
                <TextField
                    label="Mafia Kill Power"
                    type="number"
                    value={mafiaKillPower}
                    onChange={(event) => {
                        const value = event.target.value
                        setMafiaKillPower(value === "" ? "" : Math.min(3, Math.max(1, Number.parseInt(value, 10) || 1)))
                    }}
                    slotProps={{ htmlInput: { min: 1, max: 3, step: 1 } }}
                />

                {Array.from({ length: numberOfPlayers }, (_, index) => (
                    <Stack key={index} direction="row" spacing={1}>
                        <TextField
                            select
                            label={`Player ${index + 1}`}
                            value={selectedPlayers[index] ?? "NEW"}
                            onChange={(event) => setSelectedPlayers((current) => current.map((player, playerIndex) => playerIndex === index ? event.target.value : player))}
                            sx={{ flex: 1 }}
                        >
                            <MenuItem value="NEW">NEW</MenuItem>
                            {players?.map((player) => (
                                <MenuItem
                                    key={player.player_id}
                                    value={player.name}
                                    disabled={selectedPlayers.some((selected, playerIndex) => playerIndex !== index && selected === player.name)}
                                >
                                    {player.name}
                                </MenuItem>
                            ))}
                        </TextField>
                        {(selectedPlayers[index] ?? "NEW") === "NEW" && (
                            <TextField
                                label="New player name"
                                value={newPlayerNames[index] ?? ""}
                                onChange={(event) => setNewPlayerNames((current) => current.map((name, nameIndex) => nameIndex === index ? event.target.value : name))}
                                sx={{ flex: 1 }}
                            />
                        )}
                    </Stack>
                ))}
                {playerNames.length > 0 && (
                    <Button type="submit" variant="contained" sx={{backgroundColor: "var(--night)"}}>
                        To Role Entry
                    </Button>
                )}
            </Stack>
        </DynamicPage>
    )
}
