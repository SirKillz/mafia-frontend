"use client";

import DynamicPage from "../common/DynamicPage";
import ViewTitle from "../common/ViewTitle";
import Subtitle from "../common/Subtitle";

import { PLAYERS } from "@/game/objModules/players";
import { GAME } from "@/game/objModules/mafiaGame";

import { getVoteMajority } from "@/game/services/game";

export default function DaytimeView() {
    return (
        <DynamicPage
            backgroundColor="var(--day)"
        >
            <ViewTitle title={`Day: ${GAME.dayCount}`} color="black"/>
            <Subtitle title={`Votes Needed to Kill: ${getVoteMajority()}`} color="black"/>
        </DynamicPage>
    )
}