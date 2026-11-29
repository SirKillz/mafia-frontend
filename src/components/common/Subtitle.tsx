"use client";

import { Typography } from "@mui/material";

type Props = {
    title: string
    color?: string
}

export default function Subtitle({ title, color = "white" }: Props) {
    return (
        <Typography 
            variant="h4" 
            sx={{ 
                color: color,
                fontFamily: "var(--font-special-elite)", 
            }}
        >
                {title}
        </Typography>
    )
}