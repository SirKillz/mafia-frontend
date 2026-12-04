"use client";

import { Button } from "@mui/material";

import DynamicPage from "../common/DynamicPage";

import useGameViewStore from "@/store/gameViewStore";

export default function NightView() {

    const updateView = useGameViewStore(state => state.updateView);

    return (
        <DynamicPage
            backgroundColor="var(--night)"
        >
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