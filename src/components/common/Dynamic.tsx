"use client"

import { Box } from "@mui/material"

type Props = {
    children: React.ReactNode
}

export default function DynamicPage({ children }: Props) {
    return (
        <Box sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
        }}>
            {children}
        </Box>
    )
}