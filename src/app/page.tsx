"use client"

import Image from "next/image"

import { Box, Stack, Button } from "@mui/material"

import StaticPage from "@/components/common/StaticPage"

export default function Home() {
  return (
    <StaticPage>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "100%",
          width: "100%",
          backgroundImage: "url('/mafia-background.png')",
          backgroundSize: "cover",
        }}
      >
        <Image 
          src="/mafia.png"
          alt="Mafia Logo"
          width={800}
          height={300}
        />
        
        <Stack
          direction={"row"}
          spacing={2}
        >
          <Button
            href="/game"
            variant="contained"
            sx={{
              backgroundColor: "var(--mafia)",
              color: "black",
              fontSize: "2.5rem",
            }}
          >
            ENJOY
          </Button>

          <Button
            href="/stats"
            variant="contained"
            sx={{
              backgroundColor: "var(--mafia)",
              color: "black",
              fontSize: "2.5rem",
            }}
          >
            Stats
          </Button>
          
        </Stack>
      </Box>
    </StaticPage>
  )
}
