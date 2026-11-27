"use client"

import { Box, Typography, Alert } from "@mui/material"

import DynamicPage from "../common/DynamicPage"
import GenericLoading from "../common/GenericLoading"

import { useGetPlayers } from "@/hooks/players"


export default function PlayerEntryView() {

    const {
        isPending: isGettingPlayers,
        isError: isErrorGettingPlayers,
        data: players,
    } = useGetPlayers({ enabled: true })

    return (
        <DynamicPage
            backgroundColor="var(--mafia)"
        >
            <Box>
                <Typography 
                    variant="h2" 
                    sx={{ 
                        color: "white",
                        fontFamily: "var(--font-special-elite)", 
                    }}
                >
                        Player Entry & Rules
                </Typography>
            </Box>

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
            
            
        </DynamicPage>
    )
}