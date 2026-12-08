"use client";

import { useState } from "react";

import { Box, Typography, Button } from "@mui/material";

type Props = {
    backgroundColor?: string,
    textColor?: string,
    text?: string
}

export default function FullScreenPopUp({backgroundColor, textColor, text}: Props) {

    const [isEnabled, setIsEnabled] = useState(true);

    if (isEnabled) {
        return (
            <Box
                sx={{
                    backgroundColor: backgroundColor,
                    height: "100vh",
                    width: "100vw",
                    display: "flex",
                    flexDirection: "column",
                    position: "fixed",
                    zIndex: 9999
                }}
            >
                <Typography
                    sx={{color: textColor}}
                >
                    {text}
                </Typography>
                <Button
                    variant="contained"
                    onClick={() => setIsEnabled(false)}
                >
                    Back
                </Button>
            </Box>
        )
    }

    return <></>
}