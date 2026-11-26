"use client"

import Image from "next/image"

import { Box } from "@mui/material"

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
      </Box>
    </StaticPage>
  )
}
