"use client";

import { Typography } from "@mui/material";

type Props = {
    title: string
    color?: string
}

export default function ViewTitle({ title, color = "white" }: Props) {
    return (
        <Typography 
            variant="h2" 
            sx={{ 
                color: color,
                fontFamily: "var(--font-special-elite)", 
            }}
        >
                {title}
        </Typography>
    )
}