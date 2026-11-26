"use client"

import { Box } from "@mui/material"

type Props = {
    children: React.ReactNode
}

export default function StaticPage({ children }: Props) {
    return (
        <Box sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            height: "100vh"
        }}>
            {children}
        </Box>
    )
}