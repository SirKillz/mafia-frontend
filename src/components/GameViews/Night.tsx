"use client";

import { GAME } from "@/game/objModules/mafiaGame";

import { useState } from "react";

import { Button } from "@mui/material";

import { NightRoutine } from "@/types/common";
import DynamicPage from "../common/DynamicPage";
import ViewTitle from "../common/ViewTitle";
import Subtitle from "../common/Subtitle";
import RoleActionButtons from "../night/RoleActionButtons";

import useGameViewStore from "@/store/gameViewStore";

export default function NightView() {

    const updateView = useGameViewStore(state => state.updateView);

    const [nightRoutine, setNightRoutine] = useState<NightRoutine>(null);

    const handleNightRoutine = (routine: NightRoutine) => {
        setNightRoutine(routine);
    }

    return (
        <DynamicPage
            backgroundColor="var(--night)"
        >
            <ViewTitle title={`Night: ${GAME.nightCount}`} color="white"/>
            <Subtitle title={nightRoutine ?? "None"}/>
            <RoleActionButtons onSetNightRoutine={handleNightRoutine}/>

            <Button 
                onClick={() => updateView("Day")}
                variant="contained"
                sx={{
                    color: "black",
                    backgroundColor: "var(--day)"
                }}
            >
                Go To Day
            </Button>
        </DynamicPage>
    )
}