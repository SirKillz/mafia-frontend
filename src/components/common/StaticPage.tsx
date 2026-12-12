"use client"

import { Box } from "@mui/material"

type Props = {
    children: React.ReactNode
    backgroundColor?: string
}

export default function StaticPage({ children, backgroundColor }: Props) {
    return (
        <Box sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            height: "100vh",
            padding: "1.5rem",
            backgroundColor: backgroundColor || "var(--background)",
            gap: "1rem"
        }}>
            {children}
        </Box>
    )
}