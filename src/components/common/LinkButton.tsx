"use client"

import { useRouter } from "next/router"

import { Button } from "@mui/material"

type Props = {
    href: string
    text: string
    textColor?: string
    backgroundColor?: string
}

export default function LinkButton(
    { 
        href, 
        text, 
        textColor="black",
        backgroundColor="mafia", 
    }: Props
) {
    const router = useRouter()

    return (
        <Button
            variant="contained"
            sx={{
                color: textColor,
                backgroundColor: backgroundColor,
            }}
            onClick={() => router.push(href)}
        >
            {text}
        </Button>
    )
}