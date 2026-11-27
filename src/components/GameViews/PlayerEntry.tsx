"use client"

import { Box, Typography } from "@mui/material"

import DynamicPage from "../common/DynamicPage"


export default function PlayerEntryView() {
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
            
        </DynamicPage>
    )
}