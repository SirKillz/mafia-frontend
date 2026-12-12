"use client"

import { GAME } from "@/game/objModules/mafiaGame"
import { getPlayerById } from "@/game/services/player"

import { Typography, Button } from "@mui/material"

import StaticPage from "../common/StaticPage"
import ViewTitle from "../common/ViewTitle"
import Subtitle from "../common/Subtitle"

import useGameViewStore from "@/store/gameViewStore"

export default function NightResultsView() {

    const updateView = useGameViewStore(state => state.updateView);

    return (
        <StaticPage
            backgroundColor="var(--night)"
        >
            <ViewTitle title={"Night Time Results:"}/>
            <Subtitle title={"Deaths:"}/>
            <ul>
                {GAME.lastNightRoutine.deaths.map((playerId) => (
                    <li key={playerId}><Typography sx={{color: "white"}}>{getPlayerById(playerId)?.name}</Typography></li>
                ))}
            </ul>
            <Subtitle title="Silenced Player:"/>
            <ul>
                {
                    GAME.lastNightRoutine.silencedPlayer
                    
                        ? <li><Typography sx={{color: "white"}}>{getPlayerById(GAME.lastNightRoutine.silencedPlayer)?.name}</Typography></li>
                        : <li><Typography>None</Typography></li>
                }
            </ul>

            <Button
                variant="contained"
                sx={{backgroundColor: "var(--day)", color: "black"}}
                onClick={() => updateView("Day")}
            >
                Go to Day
            </Button>
        </StaticPage>
    )
}