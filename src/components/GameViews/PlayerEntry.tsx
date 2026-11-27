"use client"

import { Box } from "@mui/material"

import DynamicPage from "../common/DynamicPage"


export default function PlayerEntryView() {
    return (
        <DynamicPage
            backgroundColor="var(--mafia)"
        >
            <Box>
                <h1>Player & Rule Entry</h1>
            </Box>
            
        </DynamicPage>
    )
}