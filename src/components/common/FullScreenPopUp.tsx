"use client";

import { Box, Typography, Button } from "@mui/material";

type Props = {
    backgroundColor?: string,
    textColor?: string,
    text?: string,
    onClose: () => void
}

export default function FullScreenPopUp({backgroundColor, textColor, text, onClose}: Props) {
    return (
        <Box
            role="dialog"
            aria-modal="true"
            sx={{
                position: "fixed",
                inset: 0,
                zIndex: 9999,
                width: "100vw",
                height: "100vh",
                boxSizing: "border-box",
                backgroundColor,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 3,
                p: 3,
                textAlign: "center"
            }}
        >
            <Typography sx={{ color: textColor, fontSize: { xs: "2rem", sm: "3rem", fontFamily: "var(--special-elite)" } }}>
                {text}
            </Typography>
            <Button variant="contained" onClick={onClose}>
                Close
            </Button>
        </Box>
    )
}
