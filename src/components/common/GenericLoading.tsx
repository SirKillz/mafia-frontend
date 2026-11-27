"use client";

import { Box, Typography } from "@mui/material";
import CircularProgress from '@mui/material/CircularProgress';

type Props = {
    loadingMessage: string;
}

export default function GenericLoading({ loadingMessage }: Props) {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "row",
                gap: "1rem",
                alignItems: "center",
            }}
        >
            <Typography
                variant="h3"
                sx={{
                    color: "white",
                    fontFamily: "var(--font-special-elite)",
                }}
            >
                {loadingMessage}
            </Typography>
            <CircularProgress color="inherit" />
        </Box>
    )
}