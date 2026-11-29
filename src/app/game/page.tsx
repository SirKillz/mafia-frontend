"use client"

import useGameViewStore from "@/store/gameViewStore"

import PlayerEntryView from "@/components/GameViews/PlayerEntry"
import RoleEntryView from "@/components/GameViews/RoleEntry"
import DaytimeView from "@/components/GameViews/Day"

export default function Game() {

    const view = useGameViewStore((state) => state.view)

    function renderView() {
        switch (view) {
            case "Player Entry":
                return <PlayerEntryView />
            case "Role Entry":
                return <RoleEntryView />
            case "Day":
                return <DaytimeView />
            default:
                return <></>
        }
    }

    return (
        <>
            {renderView()}
        </>
    )
}