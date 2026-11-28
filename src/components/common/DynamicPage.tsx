"use client"

import { Box } from "@mui/material"

type Props = {
    children: React.ReactNode
    backgroundColor?: string
}

export default function DynamicPage({ children, backgroundColor }: Props) {
    return (
        <Box sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            minHeight: "100vh",
            padding: "1.5rem",
            backgroundColor: backgroundColor || "var(--background)",
            gap: "1rem",
        }}>
            {children}
        </Box>
    )
}